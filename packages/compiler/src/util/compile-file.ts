import type { ParserOptions } from "@babel/parser";
import type { Config } from "@marko/compiler";
import type { TagDefinition, TemplateFile } from "@marko/compiler/babel-utils";
import type * as t from "@marko/compiler/types";

import type { HookModule } from "../babel-plugin/util/plugin-hooks";
import type { TaglibLookup } from "../taglib/lookup";
import type { Translator } from "./try-load-translator";

export type CompileStage =
  | "parse"
  | "migrate"
  | "transform"
  | "analyze"
  | "translate";

/** A compile's config as the pipeline reads it: every option, with its translator loaded. */
export type MarkoOpts = Omit<Required<Config>, "translator"> & {
  translator: Translator;
};

/** Babel's options for a template's file, as Marko's plugin finds them. */
export type FileOpts = t.BabelFile["opts"] & {
  parserOpts: ParserOptions & {
    plugins: NonNullable<ParserOptions["plugins"]>;
    markoOpts: MarkoOpts;
  };
  generatorOpts?: object;
  plugins: unknown[];
  presets: unknown[];
};

/** A template as the cache keeps it: all its outputs and the templates loading it
 * read. The Babel file it was analyzed as goes once Babel's caches are cleared. */
export interface CachedFile extends TemplateFile {
  ___taglibLookup: TaglibLookup;
  /** The templates its analysis loaded, by filename. */
  ___analyzedFiles: Map<string, CachedFile>;
}

/** What the compile pipeline keeps on the Babel file it analyzes or translates a
 * template as, beyond Babel's own. */
export interface CompileFile extends t.BabelFile {
  opts: FileOpts;
  markoOpts: MarkoOpts;
  /** The program's scope, as on Babel's own `File`. */
  scope: t.Scope;
  ___compileStage: CompileStage;
  ___taglibLookup: TaglibLookup;
  /** On the file, as the pipeline imports `babel-utils`, whose loaders call it. */
  ___getMarkoFile: (
    code: string,
    fileOpts: FileOpts,
    markoOpts: MarkoOpts,
  ) => CachedFile;
  /** The templates its analysis loaded, by filename. */
  ___analyzedFiles: Map<string, CachedFile>;
  /** Those and the ones its translate loads, unset while it is analyzed. */
  ___loadedFiles: Map<string, CachedFile> | undefined;
  /** What the translator keeps while it analyzes this file. */
  ___analysisStates: unknown[] | undefined;
  /** What the translator keeps while it builds an output from this file. */
  ___outputStates: unknown[] | undefined;
  ___hasParseErrors?: boolean;
  /** The tag hooks of each tag name, as the migrate and transform stages load them. */
  MIGRATOR_CACHE?: Record<string, HookModule[]>;
  TRANSFORMER_CACHE?: Record<string, HookModule[]>;
  buildCodeFrameError(node: t.Node | null | undefined, msg: string): Error;
}

/** What the compile pipeline keeps on a tag node, beyond its Babel fields. */
export type TagNode = t.MarkoTag & {
  /** The tag's definition, as the parser looked it up (`null` for none). */
  tagDef?: TagDefinition | null;
  _isDynamicString?: boolean;
  extra?: t.MarkoTag["extra"] & { tagNameImported?: string };
};
