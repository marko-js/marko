import { dirname, join } from "path";

import {
  getFile,
  getProgram,
  importDefault,
  loadFileForImport,
  type TemplateFile,
} from "@marko/compiler/babel-utils";
import {
  getOutputOptions,
  getVirtualPath,
  resolvePackageImport,
} from "@marko/compiler/internal/translator";
import * as t from "@marko/compiler/types";

import { generateUid } from "./generate-uid";
import {
  getDeclarationRoot,
  getExprRoot,
  getFnRoot,
  type MarkoRootPath,
} from "./get-root";
import isInvokedFunction from "./is-invoked-function";
import isStatic from "./is-static";
import { isOutputHTML, isPatch } from "./marko-config";
import { isGuardedReason, type Reason } from "./reasons";
import {
  getCanonicalExpr,
  isRegisteredFnExtra,
  type RegisteredFnExtra,
} from "./references";
import { sibling } from "./relative-path";
import { allocateRegistrationId } from "./resume-ids";
import { callRuntime, getRuntimePath, importRuntime } from "./runtime";
import {
  getReasonForExpr,
  getReasonForFunction,
  landsInitialValue,
  landsRetainedAsInput,
} from "./solve-reasons";
import { ALWAYS, mergeSources } from "./sources";
import { createAnalysisMap } from "./state";
import {
  getLiteralName,
  isValidPropertyIdentifier,
  toMemberExpression,
} from "./to-property-name";
import { isEverWritten } from "./write-guard";

const kRegisteredExports = Symbol("registered exports");
declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    // Every name an export is reachable by -> its reserved registration.
    [kRegisteredExports]?: Map<string, RegisteredExport>;
  }
  export interface ImportDeclarationExtra {
    /** Each local binding the template registers -> the export it imports. */
    registeredImports?: Map<string, RegisteredExport>;
  }
}

/**
 * An export registered under an id: the template that declares it, and the
 * canonical name it is exported under.
 */
export interface RegisteredExport {
  registryId: string;
  exportName: string;
  filename: string;
}

export const referencesByFn = createAnalysisMap<
  RegisteredFnExtra,
  Set<t.NodeExtra>
>();
const referencesByImport = createAnalysisMap<
  {
    node: t.ImportDeclaration;
    local: string;
    registered: RegisteredExport;
    /** Only for a template: the outermost functions its references sit in. */
    fnRoots?: Set<t.NodeExtra>;
  },
  Set<t.NodeExtra>
>();

// Tracks a function its template may register once client code reads it,
// reserving the id an importer registers it under when it is exported.
export function trackFunction(
  fn: t.NodePath<t.Function>,
  fnExtra: RegisteredFnExtra,
  markoRoot: MarkoRootPath,
) {
  if (isStatic(markoRoot)) {
    reserveExportRegistryId(fnExtra, fn, markoRoot);
    const exprs = getStaticDeclExprs(fn);
    if (exprs.size) {
      referencesByFn.set(fnExtra, exprs);
    }
  } else {
    referencesByFn.set(fnExtra, new Set([fnExtra.exprRoot]));
  }
}

export function canIgnoreRegister(
  markoRoot: MarkoRootPath,
  exprRoot: t.NodePath<t.Node>,
) {
  return (
    // bail within a placeholder
    markoRoot.isMarkoPlaceholder() ||
    // bail within a server only statement
    (markoRoot.isMarkoScriptlet() &&
      (!markoRoot.node.static || markoRoot.node.target === "server")) ||
    // bail within the tag name
    (markoRoot.isMarkoTag() && markoRoot.node.name == exprRoot.node)
  );
}

// When client code reads each function; reasons may still grow, so
// this only widens them and registration waits until they settle.
export function addFunctionReasons() {
  for (const [fnExtra, exprExtras] of referencesByFn) {
    const reason = resolveReason(exprExtras, fnExtra);
    if (reason) {
      fnExtra.reason = mergeSources(fnExtra.reason, reason);
    }
  }
}

export function finalizeRegistrations() {
  const programExtra = getProgram().node.extra;
  for (const fnExtra of referencesByFn.keys()) {
    if (isEverWritten(fnExtra.section, fnExtra.reason)) {
      fnExtra.name = generateUid(fnExtra.name);
      fnExtra.registryId =
        fnExtra.exportRegistryId ?? allocateRegistrationId("fn", fnExtra.name);
      programExtra.isInteractive ||= !isGuardedReason(fnExtra.reason);
    }
  }

  for (const [
    { node, local, registered, fnRoots },
    exprExtras,
  ] of referencesByImport) {
    const reason = fnRoots
      ? resolveTemplateReason(exprExtras)
      : resolveReason(exprExtras, undefined);
    if (reason) {
      if (!fnRoots || !isTemplateShipped(fnRoots, exprExtras)) {
        const extra = (node.extra ??= {});
        extra.registeredImports ??= new Map();
        extra.registeredImports.set(local, registered);
      }
      programExtra.isInteractive ||= !isGuardedReason(reason);
    }
  }
}

/**
 * Tracks an export imported from another template that registers under an id,
 * if it does. The importing template registers it (under that id) when client
 * code reads its own references.
 */
export function trackImport(
  importDecl: t.NodePath<t.ImportDeclaration>,
  local: string,
  registered: RegisteredExport | null,
) {
  if (!registered) return;
  const binding = importDecl.scope.getBinding(local);
  if (!binding) return;

  const fnRoots =
    registered.exportName === "default" ? new Set<t.NodeExtra>() : undefined;
  const exprs = new Set<t.NodeExtra>();
  addBindingExprs(binding, exprs, new Set(), fnRoots);
  if (exprs.size) {
    referencesByImport.set(
      { node: importDecl.node, local, registered, fnRoots },
      exprs,
    );
  }
}

// A named import may resolve to a function or to a template. Its uses as a
// tag and its registration must agree on the same export.
interface ResolvedImport extends RegisteredExport {
  /** How this template imports the default export directly, when accessible. */
  tagImport?: string;
}

const namedImports = createAnalysisMap<
  t.ImportSpecifier,
  ResolvedImport | null
>();

export function resolveNamedImport(
  specifier: t.ImportSpecifier,
  request: string,
  file?: TemplateFile,
) {
  let result = namedImports.get(specifier);
  if (result === undefined) {
    file ??= loadFileForImport(getFile(), request);
    result = file
      ? (resolveExport(file, getLiteralName(specifier.imported), request) ??
        null)
      : null;
    namedImports.set(specifier, result);
  }
  return result;
}

// Resolve on demand: a template in an import cycle may still be analyzing.
function resolveExport(
  file: TemplateFile,
  exportName: string,
  request: string,
  seen = new Set<string>(),
): ResolvedImport | undefined {
  const { filename } = file;
  if (exportName === "default") {
    // A package may expose the barrel but keep the template private.
    return {
      registryId: file.metadata.marko.id,
      exportName,
      filename,
      tagImport:
        request[0] === "." ||
        resolvePackageImport(getFile(), request) === filename
          ? request
          : undefined,
    };
  }
  const key = filename + "\0" + exportName;
  if (seen.has(key)) return;
  seen.add(key);

  const registered =
    file.ast.program.extra?.[kRegisteredExports]?.get(exportName);
  if (registered) return registered;

  function follow(
    decl:
      | t.ImportDeclaration
      | t.ExportNamedDeclaration
      | t.ExportAllDeclaration,
    name: string,
  ) {
    // The re-exporting template resolves its own <tag> shorthand.
    const source = decl.extra?.tagImport ?? decl.source!.value;
    const child = loadFileForImport(getFile(), source, file);
    if (!child) return;
    let next = source;
    if (source[0] === ".") {
      next =
        request[0] === "."
          ? getVirtualPath(getFile().filename, child.filename)
          : join(dirname(request), source).replaceAll("\\", "/");
    }
    return resolveExport(child, name, next, seen);
  }

  // Explicit exports shadow every star export, regardless of source order.
  const { body } = file.ast.program;
  for (const child of body) {
    if (child.type !== "ExportNamedDeclaration") continue;
    if (
      child.declaration &&
      t.getOuterBindingIdentifiers(child.declaration)[exportName]
    ) {
      return;
    }
    for (const specifier of child.specifiers) {
      if (getLiteralName(specifier.exported) !== exportName) continue;
      if (specifier.type !== "ExportSpecifier") return;
      const name = getLiteralName(specifier.local);
      if (child.source) return follow(child, name);
      // A cached template retains the AST but no Babel scope.
      for (const decl of body) {
        if (decl.type !== "ImportDeclaration") continue;
        for (const imported of decl.specifiers) {
          if (
            imported.local.name === name &&
            imported.type !== "ImportNamespaceSpecifier"
          ) {
            return follow(
              decl,
              imported.type === "ImportDefaultSpecifier"
                ? "default"
                : getLiteralName(imported.imported),
            );
          }
        }
      }
      return;
    }
  }
  for (const child of body) {
    if (child.type === "ExportAllDeclaration") {
      const resolved = follow(child, exportName);
      if (resolved) return resolved;
    }
  }
}

/**
 * Writes the registrations for module scoped functions: the ones this template
 * exports and registers itself, and the ones it imports from a template that
 * reserved a register id without registering it; and for templates it imports.
 */
export function writeModuleRegistrations(program: t.NodePath<t.Program>) {
  const file = getFile();
  const statements: t.Statement[] = [];
  const seen = new Set<string>();

  for (const child of program.node.body) {
    const registeredImports =
      t.isImportDeclaration(child) && child.extra?.registeredImports;
    if (registeredImports) {
      for (const [local, registered] of registeredImports) {
        if (seen.has(registered.registryId)) continue;
        seen.add(registered.registryId);

        // The dom output shares a module per export, so templates that import
        // the same one do not each carry a copy of its registration into the
        // bundle. The html output has no bundle to keep small, and a server
        // template registers itself.
        if (isOutputHTML()) {
          if (registered.exportName !== "default") {
            statements.push(buildRegistration(local, registered.registryId));
          }
        } else {
          importDefault(file, resolveRegisterModule(file, registered));
        }
      }
    } else if (child.type === "ExportNamedDeclaration") {
      addExportRegistrations(child, seen, statements);
    }
  }

  program.node.body.push(...statements);
}

function resolveReason(
  exprExtras: Set<t.NodeExtra>,
  fnExtra: RegisteredFnExtra | undefined,
) {
  let reason: undefined | Reason;
  for (const exprExtra of exprExtras) {
    const extra = getCanonicalExpr(exprExtra);
    if (!extra.dropped && (!exprExtra.consumed || extra.retained)) {
      reason = mergeSources(reason, getReasonForFunction(extra, fnExtra));
    }
  }

  return reason;
}

// When the server writes a template: an effect reading it runs on the client
// instead; a patch may write one in an unknown tag's input or a `<let>`'s initial value.
function resolveTemplateReason(exprExtras: Set<t.NodeExtra>) {
  let reason: undefined | Reason;
  for (const exprExtra of exprExtras) {
    const extra = getCanonicalExpr(exprExtra);
    if (!extra.isEffect) {
      // A dynamic tag reads its attributes as one; one its known templates read
      // derives where the template goes past the call.
      const passed = exprExtra.derives ? exprExtra : extra;
      reason = mergeSources(
        reason,
        isPatch() && (landsRetainedAsInput(passed) || landsInitialValue(passed))
          ? ALWAYS
          : getReasonForExpr(extra),
      );
    }
  }

  return reason;
}

// A resumed instance runs its effects and registered functions, so one that
// reads the template ships it wherever this template ships.
function isTemplateShipped(
  fnRoots: Set<t.NodeExtra>,
  exprExtras: Set<t.NodeExtra>,
) {
  for (const fnRoot of fnRoots) {
    if (isRegisteredFnExtra(fnRoot)) return true;
  }

  for (const exprExtra of exprExtras) {
    if (getCanonicalExpr(exprExtra).isEffect) return true;
  }

  return false;
}

function isImportableName(name: string) {
  return t.isValidIdentifier(name);
}

// Allocate the id in the declaring template. Every export alias and every
// importer shares this registration.
function reserveExportRegistryId(
  fnExtra: RegisteredFnExtra,
  fn: t.NodePath<t.Function>,
  markoRoot: MarkoRootPath,
) {
  const exportNames = getExportNames(fn, markoRoot);
  // The generated registration module imports the function by name.
  const exportName = exportNames?.find(isImportableName);
  if (!exportName) return;

  const { filename } = getFile();
  const programExtra = getProgram().node.extra;
  const registryId = allocateRegistrationId("export", exportName);
  const registered: RegisteredExport = {
    registryId,
    exportName,
    filename,
  };
  fnExtra.exportRegistryId = registryId;
  programExtra[kRegisteredExports] ??= new Map();
  for (const name of exportNames!) {
    programExtra[kRegisteredExports].set(name, registered);
  }
}

// Only a function that _is_ an exported value can be registered by an importer,
// whether it is exported where it is declared or by a later `export { … }`.
function getExportNames(fn: t.NodePath<t.Function>, markoRoot: MarkoRootPath) {
  const localName = getExportableName(fn);
  if (localName === undefined) return;

  const exportNames =
    markoRoot.isExportNamedDeclaration() && !markoRoot.node.source
      ? [localName]
      : [];

  // A later `export { … }` reads the binding, so its specifiers are among the
  // references babel already tracks for it.
  const binding = fn.scope.getBinding(localName);
  if (binding) {
    for (const ref of binding.referencePaths) {
      const specifier = ref.parent;
      if (
        specifier.type === "ExportSpecifier" &&
        (specifier.exportKind || "value") === "value" &&
        !(ref.parentPath!.parent as t.ExportNamedDeclaration).source
      ) {
        const exportName = getLiteralName(specifier.exported);
        // A template's default export is the template itself.
        if (exportName !== "default") {
          exportNames.push(exportName);
        }
      }
    }
  }

  return exportNames.length ? exportNames : undefined;
}

// The name this function is declared under, when it is bound to one it cannot
// be reassigned through — the register id is bound to the value, not the name.
function getExportableName(fn: t.NodePath<t.Function>) {
  const { node, parent } = fn;
  if (node.type === "FunctionDeclaration") {
    return node.id?.name;
  }

  if (
    t.isVariableDeclarator(parent) &&
    parent.init === node &&
    t.isIdentifier(parent.id) &&
    t.isVariableDeclaration(fn.parentPath!.parent, { kind: "const" })
  ) {
    return parent.id.name;
  }
}

function getStaticDeclExprs(
  path: t.NodePath<t.Node>,
  exprs = new Set<t.NodeExtra>(),
  seen = new Set<t.Node>(),
  fnRoots?: Set<t.NodeExtra>,
): Set<t.NodeExtra> {
  const decl = getDeclarationRoot(path);
  // A self- or mutually-referential static/export declaration resolves back to
  // a declaration already being walked; skip it so the recursion terminates.
  if (decl && !seen.has(decl.node)) {
    seen.add(decl.node);
    for (const name in decl.getOuterBindingIdentifiers()) {
      const binding = decl.scope.getBinding(name);
      if (binding) addBindingExprs(binding, exprs, seen, fnRoots);
    }
  }

  return exprs;
}

function addBindingExprs(
  binding: NonNullable<ReturnType<t.Scope["getBinding"]>>,
  exprs: Set<t.NodeExtra>,
  seen: Set<t.Node>,
  fnRoots?: Set<t.NodeExtra>,
) {
  for (const ref of binding.referencePaths) {
    if (isInvokedFunction(ref) || ref.parentPath!.type === "Program") continue;
    const exprRoot = getExprRoot(ref);
    const markoRoot = exprRoot.parentPath;
    if (canIgnoreRegister(markoRoot, exprRoot)) continue;
    if (fnRoots) {
      const fnRoot = getFnRoot(ref);
      if (fnRoot) fnRoots.add((fnRoot.node.extra ??= {}));
    }
    if (isStatic(markoRoot)) {
      getStaticDeclExprs(ref, exprs, seen, fnRoots);
    } else {
      exprs.add((exprRoot.node.extra ??= {}));
    }
  }
}

// The exporting template registers itself inline: it is the only module that
// can, and importing its own registration back would be a cycle through the
// declaration it is registering.
function addExportRegistrations(
  node: t.ExportNamedDeclaration,
  seen: Set<string>,
  statements: t.Statement[],
) {
  const { declaration } = node;
  if (!declaration) return;

  const add = (local: string, registryId: string) => {
    if (seen.has(registryId)) return;
    seen.add(registryId);
    statements.push(buildRegistration(local, registryId));
  };

  if (declaration.type === "FunctionDeclaration") {
    if (isRegisteredFnExtra(declaration.extra)) {
      add(declaration.id!.name, declaration.extra.registryId);
    }
    return;
  }

  if (declaration.type !== "VariableDeclaration") return;

  for (const declarator of declaration.declarations) {
    const extra = declarator.init?.extra;
    if (isRegisteredFnExtra(extra) && t.isIdentifier(declarator.id)) {
      add(declarator.id.name, extra.registryId);
    }
  }
}

// The dom output's registration is an assignment into the registry: no call.
export function buildRegistration(local: string, registryId: string) {
  return t.expressionStatement(
    isOutputHTML()
      ? callRuntime("_resume", t.stringLiteral(registryId), t.identifier(local))
      : t.assignmentExpression(
          "=",
          toMemberExpression(importRuntime("_resumed"), registryId),
          t.identifier(local),
        ),
  );
}

// Keyed by the declaring template and the export's canonical name, so every
// template that imports the function resolves to the same module.
function resolveRegisterModule(
  file: t.BabelFile,
  { filename, exportName, registryId }: RegisteredExport,
) {
  const importer = file.opts.filename;
  const template = getVirtualPath(importer, filename);
  const opts = getOutputOptions();
  const request = JSON.stringify(sibling(template));
  const runtime = getRuntimePath("dom");
  return opts.resolveVirtualDependency!(importer, {
    virtualPath: `${template}.register-${exportName}.js`,
    code:
      (opts.modules === "cjs"
        ? `const value = require(${request}).${exportName};\nconst { _resumed } = require("${runtime}");\n`
        : `import { ${exportName} as value } from ${request};\nimport { _resumed } from "${runtime}";\n`) +
      `_resumed${isValidPropertyIdentifier(registryId) ? `.${registryId}` : `[${JSON.stringify(registryId)}]`} = value;\n`,
  })!;
}
