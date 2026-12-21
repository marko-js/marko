import { basename, dirname, relative, sep } from "path";

import type { ConfigAPI } from "@babel/core";
import type { MarkoMeta } from "@marko/compiler";
import type * as t from "@marko/compiler/types";

import {
  type Cached,
  createOutputAST,
  getEntryKind,
  getMarkoFile,
  type InputFile,
  isTranslatedOutput,
  setParserOptions,
  translateFile,
} from "../pipeline";
import { toCommonJS } from "../pipeline/commonjs";
import { MarkoFile } from "../pipeline/file";
import {
  CompileDependencies,
  Dependencies,
  inNodeModules,
  LookupDependencies,
} from "../taglib/dependencies";
import { TaglibLookup } from "../taglib/lookup";
import {
  type CachedFile,
  compile,
  type FileOpts,
  type CompileContext,
  type CompileState,
  type MarkoOpts,
} from "../util/compile-file";
import { cwd } from "../util/environment";
import { exists } from "../util/fs";
import { createRegistry } from "./registry";

/** What the plugin keeps on its pass, Babel's `this` in its hooks. */
interface PluginPass {
  hasLaterPlugins?: boolean;
  /** Whether the compile's output is CommonJS, converted once every plugin has run. */
  commonjs?: boolean;
}

type BabelOptions = FileOpts & {
  plugins: unknown[];
  presets: unknown[];
  parserOpts: { markoOpts: MarkoOpts & { cache: Map<unknown, unknown> } };
};

const plugin = {
  createOutputMeta,
  createRegistry,
  revalidateRead,
  childOptions,
};
// Babel shares a plugin instance across compiles. A later plugin can start a
// nested compile between manipulateOptions and parserOverride.
const pendingCompiles = new WeakMap<
  MarkoOpts,
  CompileContext & { opts: FileOpts; sourceFile: CachedFile | undefined }
>();

export default function markoPlugin(api: ConfigAPI) {
  api.assertVersion(7);
  return {
    name: "marko",
    manipulateOptions(opts: BabelOptions) {
      setParserOptions(opts.parserOpts);
      const { markoOpts } = opts.parserOpts;
      const { cache, translator } = markoOpts;
      let analyses = cache.get(translator) as Map<string, Cached> | undefined;
      if (!analyses) cache.set(translator, (analyses = new Map()));
      pendingCompiles.set(markoOpts, {
        opts,
        markoOpts,
        analyses,
        legacy: plugin,
        sourceFile: undefined,
      });
    },
    parserOverride(code: string, { markoOpts }: BabelOptions["parserOpts"]) {
      const context = pendingCompiles.get(markoOpts)!;
      context.sourceFile = getMarkoFile(code, context.opts, context);
      return createOutputAST(context.sourceFile, markoOpts);
    },
    pre(this: PluginPass, file: InputFile & { opts: BabelOptions }) {
      const { opts } = file;
      this.hasLaterPlugins = opts.plugins.length > 1 || opts.presets.length > 0;
      const { markoOpts } = opts.parserOpts;
      this.commonjs =
        markoOpts.modules === "cjs" && isTranslatedOutput(markoOpts.output);
      const context = pendingCompiles.get(markoOpts)!;
      pendingCompiles.delete(markoOpts);
      // Babel's file frames errors through its own hub; a template's are framed as Marko's.
      const { buildError: prevBuildError } = file.hub;
      const { buildCodeFrameError: prevCodeFrameError } = file;
      file.buildCodeFrameError = MarkoFile.prototype.buildCodeFrameError;
      file.hub.buildError = file.buildCodeFrameError.bind(file);
      try {
        const state = translateFile(
          file,
          context.sourceFile!,
          context,
          markoOpts,
        );
        addLegacyMeta(file, state, markoOpts);
      } finally {
        file.buildCodeFrameError = prevCodeFrameError;
        file.hub.buildError = prevBuildError;
      }
      if (this.hasLaterPlugins) file.path.scope.crawl();
    },
    post(this: PluginPass, file: t.BabelFile) {
      if (this.commonjs) toCommonJS(file);
    },
    visitor: {
      Program(program) {
        // Babel's own pass then only hoists statements marked `_blockHoist`,
        // and Marko marks none.
        if (!this.hasLaterPlugins) program.skip();
      },
    } satisfies t.Visitor<PluginPass>,
  };
}

// Preserve Babel options when loading a child through the legacy plugin.
function childOptions(opts: FileOpts, filename: string) {
  const sourceFileName = basename(filename);
  const sourceRoot = dirname(filename) + sep;
  const filenameRelative = relative(cwd, filename);
  return {
    ...opts,
    filename,
    sourceRoot,
    sourceFileName,
    filenameRelative,
    generatorOpts: {
      ...opts.generatorOpts,
      filename,
      sourceRoot,
      sourceFileName,
    },
  };
}

// For a caller that reports no changes, checks against disk what the template and the
// templates its analysis loaded watch (see `collectWatched`); marks it stale if changed.
function revalidateRead(cached: Cached) {
  const paths = new Set<string>();
  const seen = new WeakSet<Dependencies>();
  const pending = [cached.file];
  const visited = new Set(pending);
  for (let file; (file = pending.pop());) {
    collectWatched(file[compile].dependencies, paths, undefined, seen);
    for (const [filename, child] of file[compile].analysis.analyzedFiles) {
      if (!child) {
        if (exists(cached.state.fs, filename)) return true;
      } else if (!visited.has(child)) {
        visited.add(child);
        pending.push(child);
      }
    }
  }
  return cached.state.revalidate(paths).length > 0;
}

// A legacy tag hook may add arbitrary string keys. Its symbols stay with the pass.
function createOutputMeta<T extends MarkoMeta>(source: T) {
  const meta: Record<string, unknown> = {};
  for (const key in source) {
    const value = source[key];
    if (value !== undefined) meta[key] = copyMetaValue(value);
  }
  return meta as T;
}

function copyMetaValue(value: unknown) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.slice();
  if (value instanceof Set) return new Set(value);
  if (value instanceof Map) return new Map(value);
  if (value instanceof Date) return new Date(value);
  if (value instanceof RegExp) return new RegExp(value);
  const prototype = Object.getPrototypeOf(value);
  if (prototype === null || prototype === Object.prototype) return { ...value };
  throw new Error(`Unsupported metadata type of ${value.constructor?.name}`);
}

function addLegacyMeta(file: InputFile, state: CompileState, opts: MarkoOpts) {
  const meta = file.metadata.marko;
  const templates = new Set(meta.analyzedTags);
  const kind = getEntryKind(opts);
  const client = kind === "client" || kind === "load";
  if (client && meta.component?.endsWith(".marko")) {
    // A stateful Class entry imports the template module, which watches its own files.
    for (const child of state.loadedFiles!.values()) {
      if (child) templates.add(child.filename);
    }
  } else {
    const files = new Set(meta.watchFiles);
    const seen = client ? new WeakSet<Dependencies>() : undefined;
    collectWatched(state.dependencies, files, templates, seen);
    // Older bundlers watch only this list for a Class browser entry. Its loaded
    // files already include the descendants visited while building the entry.
    if (client) {
      if (meta.api === "class") files.add(file.opts.filename);
      for (const child of state.loadedFiles!.values()) {
        if (
          child?.metadata.marko.api === "class" &&
          !child.metadata.marko.component?.endsWith(".marko")
        ) {
          files.add(child.filename);
          collectWatched(child[compile].dependencies, files, files, seen);
        }
      }
    }
    meta.watchFiles = [...files];
  }
  meta.analyzedTags = templates.size
    ? ([...templates] as [string, ...string[]])
    : undefined;
}

// Revalidation omits installed paths. Reporting and revalidation each visit shared lookups once.
function collectWatched(
  deps: CompileDependencies,
  files: Set<string>,
  templates: Set<string> | undefined,
  seen: WeakSet<Dependencies> | undefined,
) {
  const report = templates !== undefined;
  templates ||= files;
  let lookup: Dependencies | undefined = deps;
  for (; lookup instanceof CompileDependencies;) {
    collectFiles(Dependencies.getFiles(lookup), files, templates);
    if (report) {
      const installed = CompileDependencies.getInstalled(lookup);
      if (installed) collectFiles(installed, files, templates);
    }
    const tags = CompileDependencies.getTags(lookup);
    if (tags) {
      for (const { filePath } of tags) {
        if (
          filePath.endsWith("marko-tag.json") &&
          (report || !inNodeModules(filePath))
        ) {
          files.add(filePath);
        }
      }
    }
    lookup = Dependencies.getParent(lookup);
  }
  for (
    ;
    lookup && !seen?.has(lookup);
    lookup = Dependencies.getParent(lookup)
  ) {
    seen?.add(lookup);
    const layer = LookupDependencies.getLayer(lookup as LookupDependencies);
    // Report installed directory configs to integrations, but skip them on cache checks.
    const reportInstalled = report && layer instanceof TaglibLookup;
    for (const taglib of layer.taglibs) {
      if (
        !taglib.discoveryDir &&
        (reportInstalled || !inNodeModules(taglib.filePath))
      ) {
        files.add(taglib.filePath);
      }
    }
  }
}

function collectFiles(
  paths: readonly string[],
  files: Set<string>,
  templates: Set<string>,
) {
  for (const path of paths)
    (path.endsWith(".marko") ? templates : files).add(path);
}
