import { dirname, isAbsolute, join, relative, resolve } from "path";

import type { TagDefinition } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { CompileDependencies } from "../taglib/dependencies";
import {
  getTagDefFile,
  isNativeTagDef,
  tagNotFoundMessage,
} from "../taglib/tag";
import { buildNodeError } from "../util/build-code-frame";
import {
  compile,
  type CachedFile,
  type CompileFile,
  type CompileState,
  type MarkoOpts,
  type TagNode,
} from "../util/compile-file";
import { cwd, root } from "../util/environment";
import { Hash } from "../util/quick-hash";
import { resolveImport } from "../util/resolve";
import { diagnosticWarn } from "./diagnostics";
import { getFile, getPathFile } from "./get-file";
import { resolveRelativePath } from "./imports";
import { getTagDefForTagName } from "./taglib";

type TagPath = t.NodePath<t.MarkoTag>;
type StaticTagPath = t.NodePath<t.MarkoTag & { name: t.StringLiteral }>;

const TRANSPARENT_TAGS = new Set([
  "for",
  "while",
  "if",
  "else",
  "else-if",
  "_no-update",
]);

export function isNativeTag(path: TagPath) {
  if ((path.node as TagNode)._isDynamicString) {
    return true;
  }

  const tagDef = getTagDef(path);
  return !!tagDef && isNativeTagDef(tagDef);
}

// Translators ask these of a body's other children too, which have no name,
// so they test it with `t.isStringLiteral` rather than reading its `type`.
export function isDynamicTag(path: TagPath) {
  return !t.isStringLiteral(path.node.name);
}

export function isAttributeTag(path: TagPath): path is StaticTagPath {
  const {
    node: { name },
  } = path;
  return t.isStringLiteral(name) && name.value[0] === "@";
}

export function isTransparentTag(path: TagPath): path is StaticTagPath {
  const {
    node: { name },
  } = path;
  return t.isStringLiteral(name) && TRANSPARENT_TAGS.has(name.value);
}

// Class macros are registered once during parsing. Only the names survive
// across outputs, since each translation reserves identifiers in its own scope.
const MACRO_NAMES = Symbol();
const MACRO_IDS = Symbol();
type MacroState = CompileState & {
  analysis: { [MACRO_NAMES]?: Set<string> };
  [MACRO_IDS]?: Map<string, string>;
};

export function registerMacro(path: t.NodePath, name: string) {
  const { analysis }: MacroState = getPathFile(path)[compile];
  const names = (analysis[MACRO_NAMES] ??= new Set());
  if (names.has(name)) {
    diagnosticWarn(path, {
      label: `A macro with the name "${name}" already exists.`,
      fix() {
        findParentTag(path)!.remove();
      },
    });
  }
  names.add(name);
}

export function hasMacro(path: t.NodePath, name: string) {
  const { analysis }: MacroState = getPathFile(path)[compile];
  return !!analysis[MACRO_NAMES]?.has(name);
}

export function isMacroTag(path: TagPath): path is StaticTagPath {
  const { name } = path.node;
  return t.isStringLiteral(name) && hasMacro(path, name.value);
}

export function getMacroIdentifierForName(path: t.NodePath, name: string) {
  const file = getPathFile(path);
  const state: MacroState = file[compile];

  if (state.stage !== "translate") {
    throw new Error(
      "getMacroIdentifierForName can only be called during the translate phase of the compiler.",
    );
  }

  let ids = state[MACRO_IDS];
  const names = state.analysis[MACRO_NAMES];
  if (!ids && names) {
    ids = state[MACRO_IDS] = new Map();
    for (const name of names) ids.set(name, file.path.scope.generateUid(name));
  }

  const id = ids?.get(name);
  if (!id) {
    throw new Error(
      "<macro> was added programmatically, but was not registered via the 'registerMacro' api in @marko/compiler/babel-utils.",
    );
  }

  return t.identifier(id);
}

export function getMacroIdentifier(path: TagPath) {
  const file = getPathFile(path);

  if (file[compile].stage !== "translate") {
    throw new Error(
      "getMacroIdentifier can only be called during the translate phase of the compiler.",
    );
  }

  if (!isMacroTag(path)) {
    throw path.buildCodeFrameError(
      "getMacroIdentifier called on non macro referencing tag.",
    );
  }

  return getMacroIdentifierForName(path, path.node.name.value);
}

export function getTagTemplate(tag: TagPath) {
  const { file } = tag.hub;
  const node = tag.node as TagNode;

  if (node.extra?.tagNameImported) {
    return join(file.opts.filename, node.extra.tagNameImported);
  }
  return getTagDef(tag)?.template;
}

export function getTagDef(path: TagPath): TagDefinition | null {
  const node = path.node as TagNode;
  const { name } = node;

  if (node.tagDef === undefined) {
    if (!t.isStringLiteral(name) || isMacroTag(path)) {
      node.tagDef = null;
    } else {
      node.tagDef =
        getTagDefForTagName(
          getPathFile(path),
          isAttributeTag(path) ? getFullyResolvedTagName(path) : name.value,
        ) || null;
    }
  }

  return node.tagDef;
}

export function getFullyResolvedTagName(path: TagPath) {
  const parts: string[] = [];
  let next: TagPath | undefined = path;
  do {
    path = next;
    const { name } = path.node;

    if (isAttributeTag(path)) {
      parts.push(path.node.name.value.slice(1));
    } else {
      // A dynamic tag's name is unknown, so its attribute tags resolve
      // against the nested tags of `*`'s definition.
      parts.push((name.type === "StringLiteral" && name.value) || "*");
      break;
    }
  } while ((next = findParentTag(path)));

  return parts.reverse().join(":");
}

export function findParentTag(path: t.NodePath): TagPath | undefined {
  let cur = path.parentPath!;

  while (cur.node) {
    if (cur.isMarkoTagBody()) {
      cur = cur.parentPath!;
      continue;
    }

    if (!cur.isMarkoTag()) {
      break;
    }

    if (isTransparentTag(cur)) {
      cur = cur.parentPath!;
      continue;
    }

    return cur;
  }
}

export function findAttributeTags(
  path: TagPath,
  attributeTags: TagPath[] = [],
): TagPath[] {
  // A tag body that holds attribute tags (`body.attributeTags`) lists them in its body.
  const attrTags = (
    path.node.body.attributeTags
      ? path.get("body").get("body")
      : path.get("attributeTags")
  ) as TagPath[];
  attrTags.forEach((child) => {
    if (isAttributeTag(child)) {
      attributeTags.push(child);
    } else if (isTransparentTag(child)) {
      findAttributeTags(child, attributeTags);
    }
  });

  return attributeTags;
}

export function getArgOrSequence(
  path: t.NodePath<t.MarkoTag | t.MarkoAttribute>,
) {
  const {
    node: { arguments: args },
  } = path;
  const len = args && args.length;

  if (len) {
    if (len > 1) {
      return t.sequenceExpression(args as t.Expression[]);
    } else {
      return args![0] as t.Expression;
    }
  }
}

export function isLoopTag(path: t.NodePath): path is StaticTagPath {
  if (!path.isMarkoTag()) {
    return false;
  }

  const { name } = path.node;
  return (
    name.type === "StringLiteral" &&
    (name.value === "while" || name.value === "for")
  );
}

export function loadFileForTag(tag: TagPath) {
  const file = getPathFile(tag);
  const node = tag.node as TagNode;
  if (node.extra?.tagNameImported) {
    return loadFileForImport(file, node.extra.tagNameImported);
  }

  const def = getTagDef(tag);
  const filename = def && def.template;

  if (filename) {
    return resolveMarkoFile(file, filename);
  }
}

export function loadFileForImport(
  file: CompileFile | CachedFile,
  request: string,
  importer = file,
) {
  // Entry translation can load another template's imports. Resolve them
  // from that template, but keep the reads on the entry's output layer.
  if (isAbsolute(request) && request.endsWith(".marko"))
    return resolveMarkoFile(file, request);
  const relativeRequest = resolveImportFrom(
    importer,
    importer.ast.program,
    request,
  );
  if (relativeRequest) {
    let filename;
    if (relativeRequest[0] === ".") {
      filename = resolve(importer.filename, "..", relativeRequest);
    } else {
      // A package's template, through the file system the compile reads.
      filename = resolveImport(
        getFile().markoOpts.fileSystem,
        dirname(importer.filename),
        relativeRequest,
        file[compile].dependencies,
      );
      if (!filename) {
        throw new Error(
          `Cannot find module '${relativeRequest}' from '${importer.filename}'`,
        );
      }
    }
    return resolveMarkoFile(file, filename);
  }
}

// `file` only says which template imports: what it loads compiles with the options
// of the file being compiled, and a loaded template loading itself is itself.
function resolveMarkoFile(
  file: CompileFile | CachedFile,
  filename: string,
): CachedFile | undefined {
  const {
    opts,
    [compile]: { load, context },
  } = getFile();
  if (filename === file.filename) {
    return "analyzing" in file ? file : load(file.code, opts, context);
  }

  // Later loads, translate's included, get the template loaded before (`null`
  // when not found) rather than a newer cache entry.
  const {
    analysis,
    loadedFiles = analysis.analyzedFiles,
    dependencies,
  } = file[compile];
  const loadedFile = loadedFiles.get(filename);
  if (loadedFile !== undefined) return loadedFile || undefined;

  let code: string;
  try {
    code = CompileDependencies.readTemplate(dependencies, filename);
  } catch (err) {
    // Only an absent file is not found; any other read error surfaces.
    const reason = (err as NodeJS.ErrnoException | null | undefined)?.code;
    if (reason !== "ENOENT" && reason !== "ENOTDIR") throw err;
    loadedFiles.set(filename, null);
    CompileDependencies.addMissing(dependencies, filename);
    return;
  }

  const plugin = context.legacy;
  const childOpts = plugin
    ? plugin.childOptions(opts, filename)
    : {
        filename,
        cwd,
        parserOpts: opts.parserOpts,
        sourceMaps: opts.sourceMaps,
      };
  const childFile = load(code, childOpts, context);
  if (!plugin) {
    CompileDependencies.addImport(
      dependencies,
      childFile[compile].dependencies,
    );
  }
  loadedFiles.set(filename, childFile);
  return childFile;
}

const idCache = new WeakMap<
  readonly string[],
  Map<string, { id: string; children: Map<string, number> }>
>();
// Percent-encode only what is unsafe in string, URL or filesystem contexts;
// `%` always encodes so the encoding stays reversible (custom ids too).
const unsafeTemplateIdCharReg = /[\u0000-\u0020\u007f-\uffff"%\\`<>;,]/g;
const normalizeTemplateId = (id: string) =>
  id.replace(
    unsafeTemplateIdCharReg,
    (ch) => "%" + ch.charCodeAt(0).toString(16),
  );
type TemplateIdOptions = Partial<
  Pick<
    MarkoOpts,
    "getTemplateId" | "optimize" | "optimizeKnownTemplates" | "root"
  >
>;

export function getTemplateId(
  opts: TemplateIdOptions | boolean,
  request: string,
  child?: string,
) {
  // Callers that predate the config pass `optimize` alone, and a boolean has
  // none of the config's fields.
  const config = opts as TemplateIdOptions;
  if (!child && config.getTemplateId) {
    return normalizeTemplateId(config.getTemplateId(request));
  }

  const id = normalizeTemplateId(relative(config.root || root, request));

  if (config.optimize) {
    const { optimizeKnownTemplates } = config;
    const knownTemplatesSize = optimizeKnownTemplates?.length || 0;
    if (knownTemplatesSize) {
      let lookup = idCache.get(optimizeKnownTemplates!);
      if (!lookup) {
        lookup = new Map();
        idCache.set(optimizeKnownTemplates!, lookup);
        for (let i = 0; i < knownTemplatesSize; i++) {
          lookup.set(optimizeKnownTemplates![i], {
            id: encodeTemplateId(i, 54),
            children: new Map(),
          });
        }
      }
      let registered = lookup.get(request);
      if (registered) {
        if (child) {
          // Numbered in request order, so the html and dom compiles must share
          // one `optimizeKnownTemplates` array to agree.
          let childId = registered.children.get(child);
          if (childId === undefined) {
            childId = registered.children.size;
            registered.children.set(child, childId);
          }
          return registered.id + childId;
        }
        return registered.id;
      }
    }

    const hash = new Hash().update(id);
    if (child) {
      hash.update(child);
    }

    return encodeTemplateId(hash.digest());
  }

  return id + (child ? `_${child}` : "");
}

export function resolveTagImport(path: t.NodePath, request: string) {
  return resolveImportFrom(getPathFile(path), path.node, request);
}

function resolveImportFrom(
  file: CompileFile | CachedFile,
  node: t.Node,
  request: string,
) {
  if (request[0] === "<") {
    const tagName = request.slice(1, -1);
    const tagDef = getTagDefForTagName(file, tagName);
    const tagEntry = tagDef && getTagDefFile(tagDef);
    const relativePath =
      tagEntry && resolveRelativePath(file, tagEntry, tagDef);

    if (!relativePath) {
      throw buildNodeError(file, node, tagNotFoundMessage(tagName));
    }

    return relativePath;
  }

  if (request.endsWith(".marko")) {
    return resolveRelativePath(file, request);
  }
}

function encodeTemplateId(id: number, base = 64) {
  const c = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_0123456789";
  let n = id;
  let r = c[n % 53]; // Avoids chars that cannot start a property name and _ (reserved).
  n = Math.floor(n / 53);

  // At most 7 characters. Known template ids pass base 54 (no digits), so one
  // plus a decimal child index never equals another id.
  for (let i = 6; n > 0 && i--; n = Math.floor(n / base)) {
    r += c[n % base];
  }

  return r;
}
