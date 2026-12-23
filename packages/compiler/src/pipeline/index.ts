import path from "path";

import type { MarkoMeta } from "@marko/compiler";
import type {
  DiagnosticOptions,
  PluginDefinition,
} from "@marko/compiler/babel-utils";
import { traverse, types as t } from "@marko/compiler/internal/babel";

import { diagnosticError, DiagnosticType } from "../babel-utils/diagnostics";
import { getFileInternal, setFileInternal } from "../babel-utils/get-file";
import { getTemplateId } from "../babel-utils/tags";
import { getRegistry } from "../taglib";
import {
  CompileDependencies,
  LookupDependencies,
  type State,
  stateOf,
} from "../taglib/dependencies";
import {
  buildCodeFrameError,
  type CompileError,
} from "../util/build-code-frame";
import {
  type CachedFile,
  compile,
  type CompileFile,
  type CompileStage,
  CompileState,
  type FileOpts,
  type MarkoOpts,
  type CompileContext,
} from "../util/compile-file";
import throwAggregateError from "../util/merge-errors";
import { type Visitors, translatorHook } from "../util/try-load-translator";
import { MarkoFile } from "./file";
import { parseMarko } from "./parser";
import { visitor as migrate } from "./plugins/migrate";
import { visitor as transform } from "./plugins/transform";
import { stripTypes } from "./strip-types";

/** A template's analysis as a compiler's cache keeps it. */
export interface Cached {
  file: CachedFile;
  /** The file system's state it was compiled in, and its count of invalidations then. */
  state: State;
  invalidations: number;
  sourceMismatch?: boolean;
}

// The pipeline sets these fields on both Marko's own file and Babel's plugin input.
export type InputFile = Omit<
  CompileFile,
  "filename" | "markoOpts" | typeof compile
>;

// Marko parses a template's code apart from the module it ends up in, so syntax
// only valid in context is allowed; the bundler or runtime still reports it.
export function setParserOptions(parserOpts: FileOpts["parserOpts"]) {
  parserOpts.allowAwaitOutsideFunction =
    parserOpts.allowImportExportEverywhere =
    parserOpts.allowReturnOutsideFunction =
    parserOpts.allowSuperOutsideMethod =
    parserOpts.allowUndeclaredExports =
    parserOpts.allowNewTargetOutsideFunction =
    parserOpts.createImportExpressions =
      true;

  parserOpts.plugins =
    parserOpts.plugins?.concat(markoParserPlugins) ??
    markoParserPlugins.slice();
}

// The parser plugins every template's code is parsed with.
const markoParserPlugins: NonNullable<FileOpts["parserOpts"]["plugins"]> = [
  "objectRestSpread",
  "classProperties",
  ["typescript", { disallowAmbiguousJSXLike: false, dts: false }],
];

/** Entries write a new module. Only template translation mutates a copy of the analyzed tree. */
export function createOutputAST(source: CachedFile, opts: MarkoOpts) {
  if (!getEntryKind(opts)) return t.cloneNode(source.ast, true);
  const program = t.program([], [], "module");
  program.loc = source.ast.program.loc;
  return t.file(program);
}

export function translateFile(
  file: InputFile,
  sourceFile: CachedFile,
  context: CompileContext,
  markoOpts: MarkoOpts,
) {
  const prevFile = getFileInternal();
  const { analyses, legacy } = context;
  initFile(file, context, markoOpts, sourceFile);
  const state = file[compile];
  try {
    state.dependencies = new CompileDependencies(
      sourceFile[compile].dependencies,
    );
    setFileInternal(file);
    const { metadata } = file;
    const source = sourceFile.metadata.marko;
    metadata.marko =
      legacy?.createOutputMeta(source) ?? createOutputMeta(source);
    metadata.marko.deps = source.deps.map((dep) =>
      typeof dep === "object" && typeof dep.code === "function"
        ? { ...dep, code: dep.code({ modules: markoOpts.modules! }) }
        : dep,
    );

    if (!isTranslatedOutput(markoOpts.output)) return state;

    // Recovery reports every error as a diagnostic, but, as without it, a
    // template with errors is not translated: its module is empty.
    if (
      markoOpts.errorRecovery &&
      metadata.marko.diagnostics.some(isErrorDiagnostic)
    ) {
      file.path.node.body = [];
      return state;
    }

    const kind = getEntryKind(markoOpts);
    if (kind) {
      if (markoOpts.entry && !markoOpts.linkAssets) {
        throw file.path.buildCodeFrameError(
          'The "entry" option requires the `linkAssets` compiler option to be configured.',
        );
      }
      const builder = translatorHook(markoOpts.translator, "entry");
      if (!builder)
        throw new Error(
          "@marko/compiler: the translator must provide an entry builder.",
        );
      file.ast.program.body = builder.build(file, sourceFile, kind);
      return state;
    }
    const translate = translatorHook(markoOpts.translator, "translate");
    if (!translate || typeof translate !== "object") {
      throw new Error(
        '@marko/compiler: the translator must export a "translate" visitor or return it from load("translate").',
      );
    }
    // Taglib translators are written for templates, not the entries built from them.
    runStage(file, "translate", state.analysis.lookup.translators, [translate]);
    return state;
  } catch (err) {
    if (!legacy && state.dependencies)
      recordFailedReads(err, state.dependencies, sourceFile.filename);
    // A translate that threw may leave its analysis half changed, so the
    // template is analyzed afresh next time.
    discardAnalysis(analyses, sourceFile.filename);
    throw err;
  } finally {
    finishFile(file, prevFile);
  }
}

function initFile(
  file: InputFile & Partial<CompileFile>,
  context: CompileContext,
  markoOpts: CompileContext["markoOpts"],
  sourceFile?: CachedFile,
): asserts file is CompileFile {
  file.filename = file.opts.filename;
  file.markoOpts = markoOpts;
  file[compile] = new CompileState(
    getMarkoFile,
    context,
    sourceFile?.[compile].analysis,
  );
}

// A plugin can retain a file or a path after its pass ends.
function finishFile(
  file: Partial<CompileFile>,
  previous: CompileFile | undefined,
) {
  setFileInternal(previous);
  file.markoOpts = file[compile] = undefined;
}

// Runs a compile stage: its taglib hooks, then the compiler's own visitors.
function runStage(
  file: CompileFile,
  stage: CompileStage,
  hooks: readonly PluginDefinition[],
  visitors: t.Visitor[],
) {
  file[compile].stage = stage;
  if (!hooks.length) return traverseAll(file, visitors);

  const all: t.Visitor[] = [];
  for (const hook of hooks) {
    addPlugin(file[compile].dependencies, all, hook);
  }

  all.push(...visitors);
  traverseAll(file, all);
}

// What a failed compile read, by the error it threw.
const failedReads = new WeakMap<
  object,
  { dependencies: CompileDependencies; filename: string }
>();

// A child that threw never made it into the importing template's graph.
function recordFailedReads(
  err: unknown,
  dependencies: CompileDependencies,
  filename: string,
) {
  if (err && typeof err === "object") {
    const child = failedReads.get(err);
    if (child && child.dependencies !== dependencies)
      CompileDependencies.addImport(dependencies, child.dependencies);
    failedReads.set(err, {
      dependencies,
      filename: child?.filename ?? filename,
    });
  }
}

/** What the compile that threw `err` read, so a caller can watch for its fix. */
export function getFailedReads(err: unknown) {
  if (err && typeof err === "object") {
    const failure = failedReads.get(err);
    failedReads.delete(err);
    return failure;
  }
}

export function getMarkoFile(
  code: string,
  fileOpts: FileOpts,
  context: CompileContext,
): CachedFile {
  const { markoOpts, analyses, legacy } = context;
  const { translator } = markoOpts;
  const { filename } = fileOpts;
  const output = context.legacy ? context.markoOpts.output : context.output;
  const isSource = output === "source";
  const isMigrate = output === "migrate";
  const canCache = !(isSource || isMigrate);
  // Outputs share analysis. CLI callers that change stripTypes use separate caches.
  const cached = canCache && analyses.get(filename);
  // An import cycle sees the in-progress analysis, even if its source came from the caller.
  if (cached && cached.file.analyzing) {
    if (cached.file.code !== code) cached.sourceMismatch = true;
    return cached.file;
  }
  const state = stateOf(markoOpts.fileSystem);
  // Only the legacy API allows a different id configuration on each call.
  const legacyId = legacy && getTemplateId(markoOpts, filename);
  if (
    cached &&
    cached.file.code === code &&
    (!legacy || cached.file.metadata.marko.id === legacyId) &&
    cached.state === state &&
    !legacy?.revalidateRead(cached) &&
    !cached.state.isStale(filename, cached.invalidations)
  ) {
    return cached.file;
  }

  const dir = path.dirname(filename);
  // Legacy callers can replace their analysis cache without reporting adjacent files.
  if (legacy) state.revalidateDirectory(dir);
  const { invalidations } = state;
  const prevFile = getFileInternal();
  let dependencies: CompileDependencies | undefined;
  let entry: Cached | undefined;

  const file = new MarkoFile(fileOpts, code, {
    type: "File",
    program: {
      type: "Program",
      sourceType: "module",
      body: [],
      directives: [],
      params: [t.identifier("input")],
    },
  } as t.File);
  try {
    initFile(file, context, markoOpts);
    setFileInternal(file);
    const lookupDependencies = getRegistry(
      translator,
      markoOpts.fileSystem,
      legacy?.createRegistry,
    ).dependencies(dir);
    const meta: MarkoMeta = (file.metadata.marko = {
      id: legacyId ?? getTemplateId(markoOpts, filename),
      deps: [],
      tags: [],
      watchFiles: [],
      diagnostics: [],
      api: translator.preferAPI,
    });
    dependencies = file[compile].dependencies = new CompileDependencies(
      lookupDependencies,
      filename,
    );
    if (!legacy) {
      // Its own source, which core's callers may give rather than it being read, so
      // that `revalidate` and `invalidate` reach the template with what it read.
      CompileDependencies.addFile(dependencies, filename);
    }
    // Only once the template goes stale with its lookup, as one that failed to
    // build throws here.
    const taglibLookup = (file[compile].analysis.lookup =
      LookupDependencies.getLayer(lookupDependencies));
    const cachedFile: CachedFile = {
      filename,
      code,
      ast: file.ast,
      metadata: file.metadata,
      analyzing: false,
      [compile]: {
        analysis: file[compile].analysis,
        dependencies,
      },
    };

    parseMarko(file);
    file.path.scope.crawl(); // Initialize bindings.

    if (isSource) {
      if (markoOpts.stripTypes) {
        // Types are removed only from what parsed.
        reportParseErrors(file);
        stripTypes(file);
      }
      return cachedFile;
    }

    runStage(file, "migrate", taglibLookup.migrators, [migrate]);
    reportParseErrors(file);

    if (markoOpts.stripTypes) {
      stripTypes(file);
    }

    if (isMigrate) {
      return cachedFile;
    }

    file.path.scope.crawl(); // Migrators may have changed bindings.
    const translatorTransform = translatorHook(translator, "transform");
    runStage(
      file,
      "transform",
      taglibLookup.transformers,
      translatorTransform ? [transform, translatorTransform] : [transform],
    );
    file.path.scope.crawl();

    entry = { file: cachedFile, state, invalidations };
    analyses.set(filename, entry);

    const translatorAnalyze = translatorHook(translator, "analyze");
    if (translatorAnalyze) {
      file[compile].stage = "analyze";
      // Until it ends, an import cycle back here meets an unfinished analysis.
      cachedFile.analyzing = true;
      traverseAll(file, translatorAnalyze);

      if (!markoOpts.errorRecovery && meta.diagnostics.length) {
        // Analyze failures are recorded as error diagnostics so the whole
        // template reports at once (and editors compiling with
        // `errorRecovery` keep them as recoverable diagnostics); mirror
        // the parse layer by throwing them together at the stage's end.
        const seen = new Set<string>();
        const errors: CompileError[] = [];
        for (const diag of meta.diagnostics) {
          if (diag.type !== DiagnosticType.Error) continue;
          const key = `${
            diag.loc ? `${diag.loc.start.line}:${diag.loc.start.column}` : ""
          }:${diag.label}`;
          if (seen.has(key)) continue;
          seen.add(key);
          errors.push(
            buildCodeFrameError(filename, file.code, diag.loc, diag.label),
          );
          if (legacy && errors.length === 8) break;
        }

        throwAggregateError(errors);
      }

      cachedFile.analyzing = false;
      if (entry.sourceMismatch) {
        // Only this template can reuse the caller's source for another output.
        discardAnalysis(analyses, filename);
        analyses.set(filename, entry);
      }
    }

    if (legacy) {
      for (const path of meta.watchFiles)
        CompileDependencies.addFile(dependencies, path);
    }
    return cachedFile;
  } catch (err) {
    // A compile that failed leaves no entry to hit.
    if (entry) discardAnalysis(analyses, filename);
    else if (canCache) analyses.delete(filename);
    if (!legacy && dependencies) recordFailedReads(err, dependencies, filename);
    throw err;
  } finally {
    finishFile(file, prevFile);
  }
}

// A cycle can cache an importer before its child finishes. Discard only
// importers that captured this particular analysis of the child.
function discardAnalysis(
  analyses: Map<string, Cached>,
  filename: string,
  child?: CachedFile,
) {
  const cached = analyses.get(filename);
  if (
    !cached ||
    (child &&
      cached.file[compile].analysis.analyzedFiles.get(child.filename) !== child)
  )
    return;
  analyses.delete(filename);
  const readers = cached.state.readersOf(filename);
  if (readers instanceof Set) {
    for (const reader of readers) {
      if (typeof reader === "string")
        discardAnalysis(analyses, reader, cached.file);
    }
  } else if (typeof readers === "string")
    discardAnalysis(analyses, readers, cached.file);
}

// Each part that did not parse: a diagnostic under error recovery, else thrown together.
function reportParseErrors(file: CompileFile) {
  if (!file[compile].hasParseErrors) return;
  if (file.markoOpts.errorRecovery) {
    t.traverseFast(file.path.node, (node) => {
      if (node.type === "MarkoParseError") {
        diagnosticError(file.path, {
          label: node.label,
          loc: (node.errorLoc || node.loc) as DiagnosticOptions["loc"],
        });
      }
    });
  } else {
    const errors: CompileError[] = [];
    t.traverseFast(file.path.node, (node) => {
      if (node.type === "MarkoParseError") {
        errors.push(
          buildCodeFrameError(
            file.opts.filename,
            file.code,
            (node.errorLoc || node.loc) as CompileError["loc"],
            node.label,
          ),
        );
      }
    });

    throwAggregateError(errors);
  }
}

function isErrorDiagnostic(diag: { type: string }) {
  return diag.type === DiagnosticType.Error;
}

// Only compiler fields and the widgets migration cross into an output.
// Entries are discovered during translation and belong to that output alone.
function createOutputMeta(
  source: MarkoMeta & { widgetBind?: string | true | Record<string, string> },
): MarkoMeta {
  const { id, api, component, widgetBind } = source;
  const meta: typeof source = {
    id,
    api,
    component,
    tags: source.tags?.slice(),
    deps: source.deps,
    diagnostics: source.diagnostics.slice(),
    watchFiles: [],
  };
  if (widgetBind) meta.widgetBind = widgetBind;
  return meta;
}

function mergeVisitors(all: Visitors): t.Visitor {
  if (Array.isArray(all)) {
    if (all.length === 1) {
      all = all[0];
    } else {
      return traverse.visitors.merge(all.map(toExploded));
    }
  }

  return toExploded(all);
}

const explodeCache = new WeakMap<t.Visitor, t.Visitor>();
function toExploded(visitor: t.Visitor) {
  let cached = explodeCache.get(visitor);
  if (!cached) {
    cached = traverse.visitors.explode(cloneVisitor(visitor));
    explodeCache.set(visitor, cached);
  }

  return cached;
}

function cloneVisitor(visitor: t.Visitor) {
  const clone: Record<string, unknown> = {};
  for (const key in visitor) {
    clone[key] = cloneVisit((visitor as Record<string, unknown>)[key]);
  }

  return clone as t.Visitor;
}

function cloneVisit(visit: unknown) {
  if (!visit || typeof visit !== "object") {
    return visit;
  }

  return { ...visit };
}

function traverseAll(file: CompileFile, visitors: Visitors) {
  const program = file.path;
  traverse(
    program.node,
    mergeVisitors(visitors),
    program.scope,
    (program.state = { file }),
    program,
    true, // Visits the program itself too.
  );
}

function addPlugin(
  dependencies: CompileDependencies,
  arr: t.Visitor[],
  plugin: PluginDefinition,
) {
  // Recorded before it loads, so a change to a plugin that throws is watched.
  CompileDependencies.addPlugin(dependencies, plugin);

  const hook = ((plugin.hook as { default?: unknown }).default ||
    plugin.hook) as t.Visitor | t.Visitor[];

  if (Array.isArray(hook)) {
    arr.push(...hook);
  } else {
    arr.push(hook);
  }
}

/** Normalize the legacy output and entry combination for the translator. */
export function getEntryKind({
  output,
  entry,
}: Pick<MarkoOpts, "output" | "entry">) {
  if (!isTranslatedOutput(output)) return;
  if (entry === "load") return "load";
  if (output === "hydrate") return "client";
  if (entry === "page") return output === "html" ? "server" : "client";
}

// These outputs reprint the AST, so blank lines between tags are not kept;
// keeping them would mean patching Babel's printer beyond our node types.
export function isTranslatedOutput(output: string) {
  return output !== "source" && output !== "migrate";
}
