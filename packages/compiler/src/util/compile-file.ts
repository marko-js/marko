import type { ParserOptions } from "@babel/parser";
import type { MarkoMeta } from "@marko/compiler";
import type { TagDefinition, TemplateFile } from "@marko/compiler/babel-utils";
import type {
  OutputOptions,
  TranslatorOptions,
} from "@marko/compiler/internal/translator";
import type * as t from "@marko/compiler/types";

import type { VirtualFile } from "../core";
import type { Cached } from "../pipeline";
import type { HookModule } from "../pipeline/util/plugin-hooks";
import type { CreateRegistry } from "../taglib";
import type { CompileDependencies } from "../taglib/dependencies";
import type { TaglibLookup } from "../taglib/lookup";
import type { Translator } from "./try-load-translator";

export type CompileStage =
  | "parse"
  | "migrate"
  | "transform"
  | "analyze"
  | "translate";

/** Options on the file, including its loaded translator. */
export interface AnalysisOpts extends TranslatorOptions {
  translator: Translator;
  stripTypes: boolean;
  errorRecovery?: boolean;
  htmlParseOptions?: { preserveWhitespace?: boolean };
  applyFixes?: Map<number, unknown>;
  rewriteRelativeImportExtensions?: boolean;
  optimizeKnownTemplates?: readonly string[];
  /** Where template ids are relative to: a `@marko/compiler/core` compiler's `root`. */
  root?: string;
}

export type MarkoOpts = AnalysisOpts & OutputOptions;

/** Only markoOpts is visible to tag hooks. */
export type CompileContext = {
  analyses: Map<string, Cached>;
} & (
  | {
      markoOpts: AnalysisOpts;
      legacy?: undefined;
      /** The Marko source to stop at and print, in place of an analysis. */
      output?: "source" | "migrate";
    }
  | {
      markoOpts: MarkoOpts;
      legacy: {
        createRegistry: CreateRegistry;
        createOutputMeta(source: MarkoMeta): MarkoMeta;
        revalidateRead(cached: Cached): boolean;
        childOptions(opts: FileOpts, filename: string): FileOpts;
      };
    }
);

/** The file options used by both the compiler and Babel plugin. */
export type FileOpts = t.BabelFile["opts"] & {
  parserOpts: ParserOptions;
  generatorOpts?: object;
};

/** Private to the compiler. A cached template keeps only its analysis. */
export const compile = Symbol("compile");

export class Analysis {
  // Set before parsing, after recording the dependencies of a failed lookup.
  lookup!: TaglibLookup;
  /** Templates loaded during analysis, with null for a missing template. */
  analyzedFiles = new Map<string, CachedFile | null>();
}

export interface FileAnalysis {
  [compile]: {
    analysis: Analysis;
    dependencies: CompileDependencies;
  };
}

export type CachedFile = TemplateFile &
  FileAnalysis & {
    [compile]: { loadedFiles?: never };
  };

export class CompileState {
  analysis: Analysis;
  context: CompileContext;
  dependencies!: CompileDependencies;
  stage: CompileStage;
  /** Breaks the cycle from the pipeline through babel-utils back to the loader. */
  load: typeof import("../pipeline").getMarkoFile;
  /** Translation shares analyzed imports until it loads another template. */
  loadedFiles: Analysis["analyzedFiles"] | undefined;
  virtualFiles: Map<string, VirtualFile> | undefined;
  hasParseErrors = false;
  migrators: Record<string, HookModule[]> | undefined;
  transformers: Record<string, HookModule[]> | undefined;

  constructor(
    load: CompileState["load"],
    context: CompileContext,
    source?: Analysis,
  ) {
    this.context = context;
    this.load = load;
    if (source) {
      this.stage = "translate";
      this.analysis = source;
      this.loadedFiles = source.analyzedFiles;
    } else {
      this.stage = "parse";
      this.analysis = new Analysis();
    }
  }
}

/** A translation owns its imports from the first load beyond analysis. */
export function writableLoadedFiles(
  state: CompileState | CachedFile[typeof compile],
) {
  const { analyzedFiles } = state.analysis;
  if (state.loadedFiles === analyzedFiles) {
    state.loadedFiles = new Map(analyzedFiles);
  }
  return state.loadedFiles ?? analyzedFiles;
}

export type CompileFile = t.BabelFile &
  FileAnalysis & {
    opts: FileOpts;
    markoOpts: AnalysisOpts;
    [compile]: CompileState;
    buildCodeFrameError(node: t.Node | null | undefined, msg: string): Error;
  };

/** What the compile pipeline keeps on a tag node, beyond its Babel fields. */
export type TagNode = t.MarkoTag & {
  /** The tag's definition, as the parser looked it up (`null` for none). */
  tagDef?: TagDefinition | null;
  _isDynamicString?: boolean;
  extra?: t.MarkoTag["extra"] & { tagNameImported?: string };
};
