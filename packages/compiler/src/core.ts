import path from "path";

import { generator } from "@marko/compiler/internal/babel";

import { defaultAssets } from "./defaults";
import {
  createOutputAST,
  getFailedReads,
  getMarkoFile,
  getEntryKind,
  setParserOptions,
  translateFile,
} from "./pipeline";
import { toCommonJS } from "./pipeline/commonjs";
import { MarkoFile } from "./pipeline/file";
import {
  Project,
  type ProjectOptions,
  type FileSystem,
  type Dependencies,
} from "./project";
import { CompileDependencies, stateOf } from "./taglib/dependencies";
import { virtualQuery } from "./taglib/import";
import { agentFixGuide } from "./util/agent-fix-guide";
import {
  buildCodeFrameError,
  CompileError as TemplateError,
  type LocRange,
} from "./util/build-code-frame";
import {
  type AnalysisOpts,
  type CachedFile,
  compile,
  type CompileContext,
  type FileOpts,
  type MarkoOpts,
} from "./util/compile-file";
import { endCompile, startCompile } from "./util/compiling";
import { cwd } from "./util/environment";
import { projects } from "./util/project-config";
import shouldOptimize from "./util/should-optimize";
import { type Translator as LoadedTranslator } from "./util/try-load-translator";
import { extract, getSideEffectImports } from "./util/virtual-files";

export {
  forEachDependency,
  type Dependencies,
  type FileSystem,
  type Translator,
} from "./project";

export type CompilerOptions = ProjectOptions & OutputOptions;

export interface OutputOptions {
  /** Enables in-place page updates for the tags API.
   * @experimental The patch protocol and its API may change in a minor release. */
  patches?: boolean;
  /**
   * Production output, with what only it reads in the object. Defaults from `MARKO_DEBUG` and
   * `NODE_ENV` when the Compiler is made, as `@marko/compiler` decides it.
   */
  optimize?:
    | boolean
    | {
        /** Absolute template paths for short IDs. Use the same order for every output. */
        knownTemplates?: readonly string[];
      };
  /** Namespaces the page's runtime, for several runtimes on one page. */
  runtimeId?: string;
  /** Returns source maps: each result's `map` and its `files`' (else `null`), to inline or emit. */
  sourceMaps?: boolean;
  /**
   * The module providing `flush(globals, "block" | "defer", id)`, which server entries and lazy
   * loads call to link their page's assets; leave it out when pages get their scripts another way.
   */
  linkAssets?: string;
  /** @deprecated For `lasso-marko` only. Collect Class API browser.json manifests for browser outputs. */
  browserManifests?: boolean;
}

export type CompileOptions = {
  /** Text for this call only. Imports read through the project file system. */
  source?: string;
  /** Module format for this output and its generated scripts. Defaults to `"esm"`. */
  modules?: "esm" | "cjs";
  /** Adds the hot-reload runtime (Class API). */
  hot?: boolean;
} & (
  | {
      /** The template as a module: `"html"` (the default) for the server, `"dom"` for the browser. */
      output?: "html" | "dom";
      entry?: never;
      init?: never;
    }
  | {
      /**
       * The page the server renders or a lazily loaded template's script. Both need `linkAssets`.
       */
      entry: "server" | "load";
      init?: never;
      output?: never;
    }
  | {
      /** The page's browser script. */
      entry: "client";
      /**
       * @deprecated For `lasso-marko`, which calls Class API init itself: false leaves the call out.
       * Tags and mixed pages always initialize.
       */
      init?: boolean;
      output?: never;
    }
);

export interface CompileResult {
  code: string;
  /**
   * The source map, or its JSON (bundlers take either): `null` for entries, and without
   * `sourceMaps`.
   */
  map: SourceMap | string | null;
  api: "class" | "tags";
  /** Warnings, deprecations and suggestions; errors throw. */
  diagnostics: readonly Diagnostic[];
  /** Everything the compile read: visit it with `forEachDependency`. */
  dependencies: Dependencies;
  /**
   * All generated modules imported by this output, including imports of generated modules.
   * Cache these with the code. Ordinary template imports have their own compile results.
   */
  files: readonly VirtualFile[];
  /** @deprecated For `lasso-marko`: absolute paths of Class API browser.json manifests for this browser output. */
  browserManifests?: readonly string[];
  /** Requests `code` imports for their effects alone, which a tree-shaking build keeps. */
  sideEffectImports: readonly string[];
  /**
   * Browser entries to build (a server entry's client entry, a lazily loaded template's load
   * entry), keyed in the manifest by the `id` `flush` gets; empty without `linkAssets`.
   */
  entries: readonly { kind: "client" | "load"; file: string; id: string }[];
}

/** A file a compile extracted. */
export interface VirtualFile {
  /**
   * Its template's path and a query ending in its extension (`/app/page.marko?marko-virtual=.css`),
   * which `code` imports relative to itself, so an import of it resolves to this id.
   */
  readonly id: string;
  readonly code: string;
  /** Requests imported for their effects alone, relative to this file. Omitted when empty. */
  readonly sideEffectImports?: readonly string[];
  /** Its source map, or its JSON, as a result's `map`. */
  readonly map: SourceMap | string | null;
}

export interface Diagnostic {
  type: "error" | "warning" | "deprecation" | "suggestion";
  /** The message, worded for people: it may change in any release, so match on `type`, not on it. */
  label: string;
  file: string;
  /** Lines from 1, columns from 0 in UTF-16 code units (string indices), as editors and source maps count. */
  loc: {
    start: { line: number; column: number };
    end: { line: number; column: number };
  } | null;
  /** What `migrate` can apply: `true` for an automatic fix, else the choice it asks for. */
  fix: boolean | DiagnosticFix;
}

export type DiagnosticFix =
  | { type: "confirm"; message: string; initialValue?: boolean }
  | {
      type: "select";
      message: string;
      options: { value: string; label?: string }[];
      initialValue?: string;
    };

export interface SourceOptions {
  /** Text for this call only. */
  source?: string;
}

export interface MigrateOptions extends SourceOptions {
  /**
   * The fixes to apply, by the index of each one's diagnostic and the value its choice takes.
   * Leave it out to apply every automatic fix.
   */
  applyFixes?: Map<number, unknown>;
}

export interface StripTypesOptions extends SourceOptions {
  /** Points a relative import of a `.ts`, `.mts` or `.cts` file at the JavaScript emitted for it, as TypeScript's option does. */
  rewriteRelativeImportExtensions?: boolean;
}

export interface AnalyzeResult {
  /** Every problem found, errors included, in the order `migrate` numbers them. */
  diagnostics: readonly Diagnostic[];
}

/** A template printed as Marko source. */
export interface SourceResult {
  code: string;
  diagnostics: readonly Diagnostic[];
}

/** A source map, in the shape bundlers type the maps they take. */
export interface SourceMap {
  version: number;
  file?: string;
  sourceRoot?: string;
  sources: string[];
  sourcesContent?: string[];
  names: string[];
  mappings: string;
}

/**
 * A compile's errors, with the fields bundlers print (`id`, `loc`, `frame`). Its `stack` is
 * its message alone, so a tool printing only `stack` adds `frame`.
 */
export class CompileError extends Error {
  declare name: "CompileError";
  /** The file compiled. */
  id: string;
  /** Where the first error is, which may be in a template the compile analyzed; columns count as a `Diagnostic`'s. */
  loc: { file: string; line: number; column: number } | undefined;
  /** The first error's code frame. */
  frame: string | undefined;
  /** Every error the compile found. */
  diagnostics: readonly Diagnostic[];
  /**
   * What the compile read before it failed, as a result's `dependencies`: watched, a fix
   * (a missing tag added) shows up as a change to compile it again.
   */
  dependencies: Dependencies | undefined;

  constructor(
    id: string,
    diagnostics: Diagnostic[],
    frame?: string,
    dependencies?: Dependencies,
    options?: { cause?: unknown },
  ) {
    const [first] = diagnostics;
    // Where the error is, in the template compiled or one its analysis loaded, so
    // the message alone points at it, as tools print it.
    const relative = path.relative(cwd, first.file);
    let message =
      first.label +
      (first.loc
        ? ` (${relative}:${first.loc.start.line}:${first.loc.start.column + 1})`
        : ` (${relative})`);
    if (diagnostics.length > 1) {
      // On the same line, as some tools print a message's first line alone.
      message += `, and ${diagnostics.length - 1} more error${diagnostics.length > 2 ? "s" : ""}`;
    }

    super(message, options);
    this.name = "CompileError";
    // A template error's trace says nothing, and bundlers print `stack` after the frame.
    this.stack = `${this.name}: ${message}`;
    this.id = id;
    this.loc = first.loc
      ? {
          file: first.file,
          line: first.loc.start.line,
          column: first.loc.start.column,
        }
      : undefined;
    this.frame = frame;
    this.diagnostics = diagnostics;
    this.dependencies = dependencies;
  }
}

type Target = "html" | "dom" | "server" | "client" | "load";

const outputOptions = new Set<string>([
  "optimize",
  "runtimeId",
  "patches",
  "sourceMaps",
  "linkAssets",
  "browserManifests",
] satisfies (keyof OutputOptions)[]);
const compilerOptions = new Set([
  ...outputOptions,
  "root",
  "translator",
  "fileSystem",
  "immutablePackages",
  "taglibs",
]);
// What replaces each `@marko/compiler` option `new Compiler()` does not take.
const legacyCompilerOptions: Record<string, string> = {
  resolveVirtualDependency: `the result's "files"`,
  optimizeKnownTemplates: `"optimize: { knownTemplates }"`,
};
const compileOptions = new Set<string>([
  "source",
  "hot",
  "init",
  "output",
  "entry",
  "modules",
] satisfies (keyof CompileOptions)[]);
const legacyCompileOptions: Record<string, string> = {
  resolveVirtualDependency: `the result's "files"`,
  sourceMaps: `new Compiler()'s "sourceMaps"`,
};
const sourceOptions = new Set<string>([
  "source",
] satisfies (keyof SourceOptions)[]);
const migrateOptions = new Set<string>([
  "source",
  "applyFixes",
] satisfies (keyof MigrateOptions)[]);
const stripTypesOptions = new Set<string>([
  "source",
  "rewriteRelativeImportExtensions",
] satisfies (keyof StripTypesOptions)[]);
// The pipeline's output and entry for each kind of compile.
const targets: Record<
  Target,
  {
    output: "html" | "dom" | "hydrate";
    entry?: "page" | "load";
  }
> = {
  html: { output: "html" },
  dom: { output: "dom" },
  server: { output: "html", entry: "page" },
  // The page's browser script, linked when the compiler links assets.
  client: { output: "hydrate" },
  load: { output: "dom", entry: "load" },
};
const packagePrefix = "package: ";
const noOptions = {};

// One instance for every result's empty lists, so it alone is frozen.
const none = Object.freeze([]);

/** Compiles a project's templates, keeping each one's analysis until a change invalidates it. */
export class Compiler {
  readonly project: Project;
  #root: string;
  /** The translator as given, which the agent fix guide reads. */
  #requested: unknown;
  #translator: LoadedTranslator;
  #fileSystem: FileSystem;
  #context: CompileContext;
  /** Analyses that record a template's errors, which a compile throws instead. */
  #recovering: CompileContext | undefined;
  /** Each kind of compile's config, by target and translation options. */
  #outputs = new Map<string, MarkoOpts>();
  constructor(options?: CompilerOptions);
  constructor(project: Project, options?: OutputOptions);
  constructor(
    input: CompilerOptions | Project = noOptions,
    output: OutputOptions = noOptions,
  ) {
    const shared = input instanceof Project;
    if (!shared && "lookup" in input && "discoveryNames" in input) {
      throw new Error(
        "@marko/compiler/core: construct Project and Compiler with the same copy of @marko/compiler.",
      );
    }
    const options = shared ? output : input;
    checkOptions(
      options,
      shared ? outputOptions : compilerOptions,
      legacyCompilerOptions,
      "new Compiler()",
    );
    const project = (this.project = shared ? input : new Project(input));
    const { root, idRoot, translator, fileSystem, requested } =
      projects.get(project)!;
    this.#root = root;
    this.#fileSystem = fileSystem;
    this.#translator = translator;
    this.#requested = requested;
    const {
      optimize = shouldOptimize(),
      patches = false,
      sourceMaps = false,
      browserManifests = false,
      linkAssets,
    } = options;
    if (
      typeof optimize !== "boolean" &&
      !(optimize && typeof optimize === "object")
    ) {
      throw new Error(
        `@marko/compiler/core: "optimize" must be a boolean or { knownTemplates }.`,
      );
    }
    if (typeof patches !== "boolean") {
      throw new Error(`@marko/compiler/core: "patches" is a boolean.`);
    }
    if (typeof sourceMaps !== "boolean") {
      throw new Error(`@marko/compiler/core: "sourceMaps" is a boolean.`);
    }
    if (typeof browserManifests !== "boolean") {
      throw new Error(`@marko/compiler/core: "browserManifests" is a boolean.`);
    }
    if (
      linkAssets !== undefined &&
      (typeof linkAssets !== "string" || !linkAssets)
    ) {
      throw new Error(
        `@marko/compiler/core: "linkAssets" must be the request for the module that provides \`flush\`.`,
      );
    }

    // What the pipeline reads, all set here: none comes from `configure` or `MARKO_CONFIG`.
    this.#context = {
      analyses: new Map(),
      markoOpts: {
        translator,
        root: idRoot,
        fileSystem,
        optimize: !!optimize,
        optimizeKnownTemplates:
          typeof optimize === "object" ? optimize.knownTemplates : undefined,
        runtimeId: options.runtimeId,
        patches,
        sourceMaps,
        browserManifests,
        hydrateIncludeImports: defaultAssets,
        linkAssets,
        stripTypes: true,
      },
    };
    projects.get(project)!.analyses.add(new WeakRef(this.#context.analyses));
  }

  /**
   * Reads `filename` through `fileSystem` unless `source` is given. Template errors reject
   * with a `CompileError`. File system and option errors propagate directly.
   */
  async compile(
    filename: string,
    options: CompileOptions = noOptions,
  ): Promise<CompileResult> {
    return this.compileSync(filename, options);
  }

  /** `compile` on the calling thread, for a caller that cannot wait, as a CommonJS require hook. */
  compileSync(
    filename: string,
    options: CompileOptions = noOptions,
  ): CompileResult {
    const target = getTarget(options, !!this.#context.markoOpts.linkAssets);
    const { modules = "esm", hot = false, init = true } = options;
    if (modules !== "esm" && modules !== "cjs") {
      throw new Error(
        `@marko/compiler/core: "modules" must be "esm" or "cjs".`,
      );
    }
    if (typeof hot !== "boolean") {
      throw new Error(`@marko/compiler/core: "hot" is a boolean.`);
    }
    // Only translation and what follows read these, so every compile shares the analysis.
    const key = `${target}:${modules}:${hot}:${init}`;
    let config = this.#outputs.get(key);
    if (!config) {
      config = {
        ...this.#context.markoOpts,
        ...targets[target],
        hydrateInit: init,
        modules,
        hot,
        resolveVirtualDependency: extract,
      };
      this.#outputs.set(key, config);
    }
    const file = path.resolve(this.#root, filename);
    return this.#compile(
      options.source ?? stateOf(this.#fileSystem).readTemplate(file),
      file,
      config,
    );
  }

  /**
   * Analyzes a template without translating it and resolves with every problem found, errors
   * included: whatever `compile` would reject with a `CompileError` for.
   */
  async analyze(
    filename: string,
    options: SourceOptions = noOptions,
  ): Promise<AnalyzeResult> {
    checkOptions(options, sourceOptions, noOptions, "analyze()");
    let context = this.#recovering;
    if (!context) {
      const analyses: CompileContext["analyses"] = new Map();
      this.#recovering = context = {
        analyses,
        markoOpts: { ...this.#context.markoOpts, errorRecovery: true },
      };
      projects.get(this.project)!.analyses.add(new WeakRef(analyses));
    }
    const file = path.resolve(this.#root, filename);
    let analyzed: CachedFile;
    startCompile();
    try {
      analyzed = getMarkoFile(
        options.source ?? stateOf(this.#fileSystem).readTemplate(file),
        createFileOptions(file, context.markoOpts),
        context,
      );
    } catch (err) {
      return { diagnostics: this.#reported(err, file).diagnostics };
    } finally {
      endCompile();
    }
    const diagnostics = toDiagnostics(
      analyzed.metadata.marko.diagnostics,
      file,
    );
    const guide = agentFixGuide(this.#requested, this.#root);
    if (guide) {
      const error = diagnostics.find(isError);
      if (error) error.label += guide;
    }
    return { diagnostics };
  }

  /**
   * Prints a template as Marko source with its migrations applied: every automatic fix, or
   * those `applyFixes` picks. Parts that do not parse print as written.
   */
  async migrate(
    filename: string,
    options: MigrateOptions = noOptions,
  ): Promise<SourceResult> {
    checkOptions(options, migrateOptions, noOptions, "migrate()");
    return this.#print(filename, options.source, "migrate", {
      ...this.#context.markoOpts,
      stripTypes: false,
      errorRecovery: true,
      applyFixes: options.applyFixes,
    });
  }

  /** Prints a template as Marko source with its TypeScript removed, and nothing migrated. */
  async stripTypes(
    filename: string,
    options: StripTypesOptions = noOptions,
  ): Promise<SourceResult> {
    checkOptions(options, stripTypesOptions, noOptions, "stripTypes()");
    const { markoOpts } = this.#context;
    return this.#print(
      filename,
      options.source,
      "source",
      options.rewriteRelativeImportExtensions
        ? { ...markoOpts, rewriteRelativeImportExtensions: true }
        : markoOpts,
    );
  }

  /** The runtime's entry files for `output`, as optimized or not. */
  getRuntimeEntryFiles(output: "html" | "dom"): string[] {
    return this.#translator.getRuntimeEntryFiles!(
      output,
      this.#context.markoOpts.optimize,
      this.#context.markoOpts.patches,
    );
  }

  #compile(code: string, filename: string, config: MarkoOpts): CompileResult {
    const context = this.#context;
    const opts = createFileOptions(filename, context.markoOpts);
    let file: MarkoFile | undefined;
    let outputState: ReturnType<typeof translateFile> | undefined;
    let errors: TemplateError[] | undefined;
    let sideEffectImports: string[] | undefined;
    let failedReads: ReturnType<typeof getFailedReads>;
    startCompile();
    try {
      const sourceFile = getMarkoFile(code, opts, context);
      opts.generatorOpts = createGeneratorOptions(filename, config);
      file = new MarkoFile(opts, code, createOutputAST(sourceFile, config));
      outputState = translateFile(file, sourceFile, context, config);
      // Read off the imports, before CommonJS turns them into requires.
      sideEffectImports = getSideEffectImports(file.ast.program);
      if (config.modules === "cjs") toCommonJS(file);
    } catch (err) {
      const thrown = getThrown(err, filename);
      if (thrown instanceof CompileError) throw thrown;
      ({ errors, failedReads } = thrown);
    } finally {
      endCompile();
    }

    const meta = file?.metadata.marko;
    let diagnostics: Diagnostic[] | undefined;
    if (meta) {
      for (const diag of meta.diagnostics) {
        if (diag.type === "error") {
          (errors ||= []).push(
            buildCodeFrameError(filename, code, diag.loc, diag.label),
          );
        } else {
          (diagnostics ||= []).push(
            toDiagnostic(diag.type, diag.label, filename, diag.loc, diag.fix),
          );
        }
      }
    }

    if (errors) {
      throw new CompileError(
        filename,
        this.#errors(filename, errors),
        errors[0].frame,
        (failedReads?.dependencies ?? outputState?.dependencies) as unknown as
          | Dependencies
          | undefined,
      );
    }

    const { ast } = file!;
    const { dependencies, virtualFiles: files } = outputState!;
    let browserManifests: string[] | undefined;
    // Class entries already collect these relative to the entry, including
    // server-only components that leave no import in the generated script.
    if (config.browserManifests && config.output !== "html") {
      const { deps } = meta!;
      for (let i = 0; i < deps.length; i++) {
        const dep = deps[i];
        if (typeof dep === "string" && dep.startsWith(packagePrefix)) {
          (browserManifests ||= []).push(
            path.resolve(filename, "..", dep.slice(packagePrefix.length)),
          );
        }
      }
    }
    // A huge template prints compactly, as Babel's `compact: "auto"` does, without its note.
    const { code: output, map } = generator(
      ast,
      code.length > 500_000
        ? { ...opts.generatorOpts, compact: true }
        : opts.generatorOpts,
      code,
    );
    return {
      code: output,
      map: (map as SourceMap | null) || null,
      api: meta!.api as CompileResult["api"],
      diagnostics: diagnostics || none,
      dependencies: dependencies as unknown as Dependencies,
      files: files ? Array.from(files.values()) : none,
      browserManifests,
      sideEffectImports: sideEffectImports || none,
      entries: meta!.entries || none,
    };
  }

  #print(
    filename: string,
    source: string | undefined,
    output: "source" | "migrate",
    markoOpts: AnalysisOpts,
  ): SourceResult {
    const file = path.resolve(this.#root, filename);
    const code = source ?? stateOf(this.#fileSystem).readTemplate(file);
    let printed: CachedFile;
    startCompile();
    try {
      printed = getMarkoFile(code, createFileOptions(file, markoOpts), {
        analyses: this.#context.analyses,
        markoOpts,
        output,
      });
    } catch (err) {
      throw this.#reported(err, file);
    } finally {
      endCompile();
    }
    const diagnostics = toDiagnostics(printed.metadata.marko.diagnostics, file);
    // Only a migration prints a template its errors are left in.
    if (output === "source") {
      const error = printed.metadata.marko.diagnostics.find(isError);
      if (error) {
        const framed = buildCodeFrameError(file, code, error.loc, error.label);
        throw new CompileError(
          file,
          diagnostics.filter(isError),
          framed.frame,
          printed[compile].dependencies as unknown as Dependencies,
        );
      }
    }
    return {
      code: generator(printed.ast, sourceGeneratorOptions, code).code,
      diagnostics,
    };
  }

  // The error a compile reports for what it threw. Anything it does not report propagates.
  #reported(err: unknown, filename: string) {
    const thrown = getThrown(err, filename);
    return thrown instanceof CompileError
      ? thrown
      : new CompileError(
          filename,
          this.#errors(filename, thrown.errors),
          thrown.errors[0].frame,
          thrown.failedReads?.dependencies as unknown as
            | Dependencies
            | undefined,
        );
  }

  // A compile's errors as it reports them, the first with the agent fix guide.
  #errors(filename: string, errors: TemplateError[]) {
    const guide = agentFixGuide(this.#requested, this.#root);
    const all = errors.map((err) =>
      toDiagnostic(
        "error",
        err.label,
        err.filename || filename,
        err.loc,
        false,
      ),
    );
    if (guide) all[0].label += guide;
    return all;
  }
}

const sourceGeneratorOptions = { comments: true, compact: false };

function checkOptions(
  options: object,
  allowed: Set<string>,
  legacy: Record<string, string>,
  fn: string,
) {
  for (const key in options) {
    if (!allowed.has(key)) {
      const replacement = compileOptions.has(key)
        ? `compile()'s "${key}"`
        : legacy[key];
      const hint = replacement
        ? `; use ${replacement}`
        : (suggest(key, allowed) ??
          (fn === "new Compiler()"
            ? `; Babel options, \`cache\`, \`ast\` and the rest of the legacy options are only on "@marko/compiler"`
            : ""));
      throw new Error(
        `@marko/compiler/core: ${fn} has no "${key}" option${hint}.`,
      );
    }
  }
}

// The allowed option a mistyped one most likely meant.
function suggest(key: string, allowed: Set<string>) {
  const lower = key.toLowerCase();
  for (const name of allowed) {
    if (name.toLowerCase() === lower) return ` (did you mean "${name}"?)`;
  }
}

function getTarget(compile: CompileOptions, linksAssets: boolean): Target {
  checkOptions(compile, compileOptions, legacyCompileOptions, "compile()");
  const { output, entry, init } = compile;
  if (init !== undefined && (entry !== "client" || typeof init !== "boolean")) {
    throw new Error(
      `@marko/compiler/core: "init" is a boolean for the "client" entry only.`,
    );
  }
  if (entry !== undefined) {
    if (output !== undefined) {
      throw new Error(
        `@marko/compiler/core: an entry's output is fixed, so compile() takes "output" or "entry", not both.`,
      );
    }
    if (entry !== "server" && entry !== "client" && entry !== "load") {
      throw new Error(
        `@marko/compiler/core: invalid "entry" ${JSON.stringify(entry)}; expected "server", "client" or "load".`,
      );
    }
    if (entry !== "client" && !linksAssets) {
      throw new Error(
        `@marko/compiler/core: the "${entry}" entry links its page's assets, so the Compiler needs "linkAssets".`,
      );
    }
    return entry;
  }

  if (output !== undefined && output !== "html" && output !== "dom") {
    throw new Error(
      `@marko/compiler/core: invalid "output" ${JSON.stringify(output)}; expected "html" or "dom".`,
    );
  }
  return output ?? "html";
}

const virtualPart =
  /^(?:[^?]+\.marko)?\?(?:[^&]*&)*marko-virtual=(\.[^&/?#]+)(?:&|$)/;
/** Recognizes a virtual file from a full module id or its resource query. */
export function isVirtualFile(id: string) {
  return virtualPart.test(id);
}

/**
 * Resolve a generated import from its importer or an absolute id with extra query parameters.
 * The owner is the template beside the module. The logical filename is for loader rules.
 */
export function resolveVirtualFile(request: string, importer?: string) {
  const match = virtualPart.exec(request);
  if (!match || request[0] === "?") return;
  const template = request.slice(0, request.indexOf("?"));
  if (!importer && !path.isAbsolute(template)) return;
  const owner = path.resolve(importer ? path.dirname(importer) : cwd, template);
  const part = match[1];
  return { id: owner + virtualQuery + part, owner, filename: owner + part };
}

// The options the pipeline and translators read off a template's file, as
// `@marko/compiler` hands Babel them.
function createFileOptions(
  filename: string,
  config: CompileContext["markoOpts"],
): FileOpts {
  const parserOpts: FileOpts["parserOpts"] = { sourceType: "module" };
  setParserOptions(parserOpts);
  return {
    filename,
    cwd,
    filenameRelative: config.optimize
      ? undefined
      : path.relative(cwd, filename),
    // Read by tag transformers, such as `@marko-tags/context`'s.
    sourceFileName: path.basename(filename),
    sourceMaps: config.sourceMaps,
    parserOpts,
  };
}

function createGeneratorOptions(filename: string, config: MarkoOpts) {
  const map = config.sourceMaps && !getEntryKind(config);
  return {
    comments: true,
    compact: false,
    // An entry wrapper's own map is meaningless.
    sourceMaps: map,
    sourceRoot: map ? path.dirname(filename) + path.sep : undefined,
    sourceFileName: map ? path.basename(filename) : undefined,
  };
}

// The template errors a compile threw with what it read, or the error it reports for a nested
// compile or a resolver or plugin failure that recorded reads. Anything else propagates.
function getThrown(err: unknown, filename: string) {
  const failedReads = getFailedReads(err);
  if (err instanceof CompileError) {
    // A hook's nested compile already reported the error. Watch both sets of reads.
    if (failedReads) {
      const { dependencies } = failedReads;
      if (err.dependencies instanceof CompileDependencies)
        CompileDependencies.addImport(dependencies, err.dependencies);
      err.dependencies = dependencies as unknown as Dependencies;
    }
    return err;
  }
  const errors = getTemplateErrors(err);
  if (errors) return { errors, failedReads };
  const message = (err as Error | null)?.message;
  if (!failedReads || typeof message !== "string") throw err;
  // These have no Marko frame. Keep their original stack on the cause and the
  // dependencies needed to retry the compile.
  return new CompileError(
    filename,
    [toDiagnostic("error", message, failedReads.filename, undefined, false)],
    undefined,
    failedReads.dependencies as unknown as Dependencies,
    { cause: err },
  );
}

// The template errors a compile threw, if that is what it threw.
function getTemplateErrors(err: unknown): TemplateError[] | undefined {
  if (isTemplateError(err)) return [err];
  const { errors } = (err ?? {}) as { errors?: unknown };
  if (Array.isArray(errors) && errors.length && errors.every(isTemplateError)) {
    return errors;
  }
}

function isTemplateError(err: unknown): err is TemplateError {
  return err instanceof TemplateError;
}

function isError(diagnostic: { type: string }) {
  return diagnostic.type === "error";
}

function toDiagnostics(
  diagnostics: CachedFile["metadata"]["marko"]["diagnostics"],
  file: string,
) {
  return diagnostics.map((diag) =>
    toDiagnostic(diag.type, diag.label, file, diag.loc, diag.fix),
  );
}

function toDiagnostic(
  type: Diagnostic["type"],
  label: string,
  file: string,
  loc: LocRange | false | null | undefined,
  fix: Diagnostic["fix"],
): Diagnostic {
  return {
    type,
    label,
    file,
    loc: loc
      ? {
          start: { line: loc.start.line, column: loc.start.column },
          end: {
            line: (loc.end || loc.start).line,
            column: (loc.end || loc.start).column,
          },
        }
      : null,
    fix,
  };
}
