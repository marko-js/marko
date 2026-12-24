import path from "path";

import {
  loadFileForImport,
  parseStatements,
  resolveRelativePath,
} from "@marko/compiler/babel-utils";
import {
  addFileDependency,
  createFileState,
  resolveEntryImport,
  resolveModule,
} from "@marko/compiler/internal/translator";
import * as t from "@marko/compiler/types";
import { MagicString } from "magic-string";

import { getClassState } from "./get-component-files";
import { isEagerLoad } from "./load-import";

const getEntryState = createFileState((entryFile) => ({
  shouldIncludeImport: toTestFn(entryFile.markoOpts.hydrateIncludeImports),
  imports: new Set(),
  lassoDeps: entryFile.markoOpts.browserManifests ? new Set() : undefined,
  hasComponents: false,
  splitComponentIndex: 0,
  body: [],
}));
const lassoDepPrefix = "package: ";

export default function addDependencies(entryFile) {
  const programNode = entryFile.ast.program;
  const body = [];
  addBrowserImports(new Set(), undefined, body, entryFile, entryFile);
  if (body.length) {
    programNode.body = body.concat(programNode.body);
  }
}

export const entryBuilder = {
  // The interop builds client and load entries itself, from `visit` and `finish`.
  build(file) {
    const { linkAssets, runtimeId } = file.markoOpts;
    const templateId = file.metadata.marko.id;
    const relPath = resolveRelativePath(file, file.opts.filename);
    const pageAssetArgs = [
      t.stringLiteral(templateId),
      t.identifier("template"),
      t.identifier("flush"),
    ];
    if (runtimeId) {
      pageAssetArgs.push(t.stringLiteral(runtimeId));
    }
    (file.metadata.marko.entries ||= []).push({
      kind: "client",
      file: file.opts.filename,
      id: templateId,
    });
    return [
      t.importDeclaration(
        [t.importSpecifier(t.identifier("flush"), t.identifier("flush"))],
        t.stringLiteral(linkAssets),
      ),
      t.importDeclaration(
        [t.importDefaultSpecifier(t.identifier("template"))],
        t.stringLiteral(relPath),
      ),
      t.importDeclaration(
        [
          t.importSpecifier(
            t.identifier("withPageAssets"),
            t.identifier("withPageAssets"),
          ),
        ],
        t.stringLiteral(
          resolveRelativePath(file, "marko/src/runtime/helpers/load-tag.js"),
        ),
      ),
      t.exportAllDeclaration(t.stringLiteral(relPath)),
      t.exportDefaultDeclaration(
        t.callExpression(t.identifier("withPageAssets"), pageAssetArgs),
      ),
    ];
  },
  hasInit() {
    return getEntryState().hasComponents;
  },
  finish(entryFile, exportInit) {
    const state = getEntryState();
    const { markoOpts } = entryFile;
    const entryMarkoMeta = entryFile.metadata.marko;
    const { body } = state;
    let didExportInit = false;
    if (state.lassoDeps) entryMarkoMeta.deps = [...state.lassoDeps];

    if (state.hasComponents) {
      const initId = t.identifier("init");
      const markoComponentsImport = importPath(
        resolveRelativePath(entryFile, "marko/src/runtime/components/index.js"),
      );
      if (state.splitComponentIndex) {
        markoComponentsImport.specifiers.push(
          t.importSpecifier(t.identifier("register"), t.identifier("register")),
        );
      }

      body.unshift(markoComponentsImport);

      if (markoOpts.hydrateInit || exportInit) {
        const initExpression = t.callExpression(
          initId,
          markoOpts.runtimeId ? [t.stringLiteral(markoOpts.runtimeId)] : [],
        );
        markoComponentsImport.specifiers.push(
          t.importSpecifier(initId, initId),
        );

        body.push(
          exportInit
            ? t.exportDefaultDeclaration(
                t.arrowFunctionExpression([], initExpression),
              )
            : t.expressionStatement(initExpression),
        );
      }
    } else if (exportInit) {
      body.push(
        t.exportDefaultDeclaration(
          t.arrowFunctionExpression([], t.blockStatement([])),
        ),
      );
    }

    return body;
  },
  visit(file, entryFile, visitChild) {
    const fileMeta = file.metadata.marko;
    const { implicitSplitComponent } = getClassState(file);
    const fileName = file.filename;
    const state = getEntryState();
    const { imports, lassoDeps, body } = state;

    if (implicitSplitComponent) {
      state.hasComponents = true;
    }

    if (fileMeta.component) {
      state.hasComponents = true;

      if (path.basename(fileMeta.component) === path.basename(fileName)) {
        // Stateful component.
        addImport(imports, body, resolveEntryImport(file, fileName));
        return;
      }
    }

    addBrowserImports(imports, lassoDeps, body, file, entryFile);

    for (const child of file.ast.program.body) {
      if (t.isImportDeclaration(child)) {
        const { value } = child.source;
        if (state.shouldIncludeImport(value)) {
          addImport(imports, body, resolveEntryImport(file, value));
        }
      } else if (
        t.isMarkoScriptlet(child) &&
        child.static &&
        child.target !== "server"
      ) {
        for (const stmt of child.body) {
          if (t.isImportDeclaration(stmt)) {
            const { value } = stmt.source;
            if (child.target === "client" || state.shouldIncludeImport(value)) {
              addImport(imports, body, resolveEntryImport(file, value));
            }
          }
        }
      }
    }

    // Server-only descendants can contribute styles and other browser imports.
    if (fileMeta.tags.length) {
      // Loaded lazily through their own load entries, unless loaded eagerly.
      const loadImports = isEagerLoad(entryFile)
        ? undefined
        : file.ast.program.extra?.loadImports;
      for (const tag of fileMeta.tags) {
        if (loadImports?.has(tag)) continue;
        if (tag.endsWith(".marko")) {
          visitTemplate(entryFile, file, tag, visitChild);
        } else if (/^@lasso\/marko-taglib\//.test(tag)) {
          state.hasComponents = true;
        } else {
          const importedTemplates = tryGetTemplateImports(entryFile, file, tag);
          if (importedTemplates) {
            for (const templateFile of importedTemplates) {
              visitTemplate(entryFile, file, templateFile, visitChild);
            }
          }
        }
      }
    }

    if (fileMeta.component && !implicitSplitComponent) {
      // Split component
      const splitComponentId = t.identifier(
        `component_${state.splitComponentIndex++}`,
      );
      const request = resolveEntryImport(file, fileMeta.component);
      // Imported bare too, so bundlers keep the effects of what it imports.
      addImport(imports, body, request);
      const splitComponentImport = importPath(request);
      splitComponentImport.specifiers.push(
        t.importDefaultSpecifier(splitComponentId),
      );
      body.push(
        splitComponentImport,
        t.expressionStatement(
          t.callExpression(t.identifier("register"), [
            t.stringLiteral(fileMeta.id),
            splitComponentId,
          ]),
        ),
      );
    }
  },
};

// A template `file` names, loaded through the entry as its analysis may not have.
function visitTemplate(entryFile, file, request, visitChild) {
  const childFile = loadFileForImport(entryFile, request, file);
  if (childFile) visitChild(childFile);
}

// A dependency `file` holds inline (a `style {}` block's css) as the file it extracts.
function toVirtualFile(file, dep, { markoOpts, opts: { sourceMaps } }) {
  const { virtualPath } = dep;
  let { code } = dep;
  let map;

  if (typeof code === "function") {
    code = dep.code({ modules: markoOpts.modules });
  }

  if (sourceMaps && dep.startPos !== undefined) {
    map = new MagicString(file.code, { filename: file.filename })
      .snip(dep.startPos, dep.endPos)
      .generateMap({ source: file.filename, includeContent: true });

    if (sourceMaps === "inline" || sourceMaps === "both") {
      code += dep.style
        ? `\n/*# sourceMappingURL=${map.toUrl()}*/`
        : `\n//# sourceMappingURL=${map.toUrl()}`;

      if (sourceMaps === "inline") {
        map = undefined;
      }
    }
  }

  return { map, code, virtualPath };
}

function addBrowserImports(seenImports, lassoDeps, body, file, entryFile) {
  const { filename } = file;

  for (let dep of file.metadata.marko.deps) {
    if (typeof dep !== "string") {
      dep = entryFile.markoOpts.resolveVirtualDependency(
        filename,
        toVirtualFile(file, dep, entryFile),
      );

      if (!dep) {
        continue;
      }
    } else if (isLassoDep(dep)) {
      if (lassoDeps) {
        lassoDeps.add(
          resolveLassoManifestDepRelativeToEntry(entryFile, file, dep),
        );
      }
      continue;
    }

    addImport(seenImports, body, resolveEntryImport(file, dep));
  }
}

function addImport(seenImports, body, resolved) {
  if (seenImports.has(resolved)) return;
  seenImports.add(resolved);
  body.push(importPath(resolved));
}

function importPath(path) {
  return t.importDeclaration([], t.stringLiteral(path));
}

function tryGetTemplateImports(entryFile, file, rendererRelativePath) {
  const resolvedRendererPath = tryResolveFrom(
    rendererRelativePath,
    file.filename,
  );
  let templateImports;

  if (resolvedRendererPath) {
    if (resolvedRendererPath.endsWith(".marko")) {
      addTemplateImport(resolvedRendererPath);
    } else if (resolvedRendererPath.endsWith(".js")) {
      addFileDependency(resolvedRendererPath);
      try {
        for (const statement of parseStatements(
          entryFile,
          entryFile.markoOpts.fileSystem.readFileSync(
            resolvedRendererPath,
            "utf-8",
          ),
        )) {
          if (statement.type === "ImportDeclaration") {
            addTemplateImport(statement.source.value);
          } else {
            t.traverseFast(statement, (node) => {
              if (
                node.type === "CallExpression" &&
                (node.callee.name === "require" ||
                  (node.callee.type === "MemberExpression" &&
                    node.callee.object.type === "Identifier" &&
                    node.callee.object.name === "require" &&
                    node.callee.property.type === "Identifier" &&
                    node.callee.property.name === "resolve")) &&
                node.arguments.length === 1 &&
                node.arguments[0].type === "StringLiteral"
              ) {
                addTemplateImport(node.arguments[0].value);
              }
            });
          }
        }
      } catch {
        // Ignore
      }
    }
  }

  return templateImports;

  function addTemplateImport(request) {
    if (request.endsWith(".marko")) {
      const resolvedTemplatePath = tryResolveFrom(
        request,
        resolvedRendererPath,
      );
      if (resolvedTemplatePath) {
        if (templateImports) {
          templateImports.push(resolvedTemplatePath);
        } else {
          templateImports = [resolvedTemplatePath];
        }
      }
    }
  }
}

function tryResolveFrom(request, from) {
  return request[0] === "."
    ? path.resolve(from, "..", request)
    : /^(?:[/\\]|[a-zA-Z]:)/.test(request)
      ? request
      : resolveModule(request, path.dirname(from));
}

function toTestFn(val) {
  if (typeof val === "function") {
    return val;
  }

  return val.test.bind(val);
}

function isLassoDep(dep) {
  return dep.startsWith(lassoDepPrefix);
}

/**
 * Lasso manifest deps in `lasso-marko` do not support node module resolution.
 * eg `package: @ebay/ebayui-core/browser.json` will not resolve.
 *
 * This resolution returns a direct posix relative path.
 */
function resolveLassoManifestDepRelativeToEntry(entryFile, targetFile, dep) {
  const entryFileName = entryFile.filename;
  const targetFileName = targetFile.filename;
  if (entryFileName === targetFileName) return dep;

  const resolved = toPosix(
    path.relative(
      path.dirname(entryFileName),
      path.join(targetFileName, "..", dep.slice(lassoDepPrefix.length)),
    ),
  );
  return lassoDepPrefix + (resolved[0] === "." ? resolved : `./${resolved}`);
}

const toPosix = path.sep === "/" ? (v) => v : (v) => v.replace(/\\/g, "/");
