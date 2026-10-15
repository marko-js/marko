import type * as t from "@marko/compiler/types";
import type { SourceMap } from "magic-string";

import type { TemplateFile } from "../babel-utils";

/** Compiler-wide settings available during analysis and translation. */
export interface TranslatorOptions {
  /** The module providing `flush`, when pages link their own assets. */
  linkAssets?: string;
  browserManifests: boolean;
  patches?: boolean;
  optimize: boolean;
  runtimeId?: string | null;
  sourceMaps: boolean | "inline" | "both";
  fileSystem: {
    /** Throws for a missing path. */
    statSync(path: string): {
      isFile(): boolean;
      isDirectory(): boolean;
      mtimeMs: number;
      ctimeMs: number;
    };
    readFileSync(path: string, encoding: "utf8"): string;
    /** The names of a directory's entries. */
    readdirSync(path: string): string[];
    /** Resolves links in an installed package's path; without it, paths are kept as found. */
    realpathSync?(path: string): string;
  };
  hydrateIncludeImports: RegExp | ((request: string) => boolean);
}

/** Settings for one output. Reading them before translation would make analysis order-dependent. */
export interface OutputOptions extends TranslatorOptions {
  output: "html" | "dom" | "hydrate" | "source" | "migrate";
  entry?: "page" | "load";
  modules: "esm" | "cjs";
  hot: boolean;
  hydrateInit: boolean;
  resolveVirtualDependency:
    | ((
        filename: string,
        dep: { virtualPath: string; code: string; map?: any },
      ) => string | undefined | null)
    | null;
}
export type EntryKind = "server" | "client" | "load";

/** An entry reads the analyzed template and returns statements for a fresh module. */
export interface EntryBuilder {
  build(
    file: t.BabelFile,
    template: TemplateFile,
    kind: EntryKind,
  ): t.Statement[];
}

/** Throws outside translation. */
export function getOutputOptions(): OutputOptions;
/** The working directory paths in messages are relative to: `/` in a browser. */
export const cwd: string;
/** `request` resolved from `from` as Node's `require` would, or `undefined`; a browser compile resolves none. */
export function resolveModule(
  request: string,
  from: string,
): string | undefined;

/** The module `request` names, resolved from `from` as Node's `require` would; a browser compile loads none. */
export function loadModule(request: string, from: string): unknown;

/** Check whether a package exposes a template to the importer without loading it. */
export function resolvePackageImport(
  file: t.BabelFile | TemplateFile,
  request: string,
  importer?: t.BabelFile | TemplateFile,
): string | undefined;
/** Resolve a browser import when moving it to a client entry. */
export function resolveEntryImport(
  file: t.BabelFile | TemplateFile,
  request: string,
): string;
/** The exact request between two absolute filenames, relative when on the same drive. */
export function getVirtualPath(from: string, to: string): string;
/** Keep an asset request on the legacy result. */
export function recordAssetImport(request: string): void;
/** Emit an inline asset from a template imported by this output. */
export function emitAsset(
  filename: string,
  suffix: string,
  code: string,
  map?: SourceMap,
): string | undefined;
/** Emit a generated program beside the current template in its module format. */
export function resolveVirtualProgram(
  virtualPath: string,
  statements: t.Statement[],
): string;
/** A translator's state for a template, shared by its outputs and importers. */
export function createAnalysisState<T extends {}>(
  init: () => T,
): (file: t.BabelFile | TemplateFile) => T;
/** Create a lazy accessor with independent state for analysis and each output. */
export function createFileState<T extends {}>(
  init: (file: t.BabelFile) => T,
): () => T;
/** Templates this file loaded during analysis, including null for missing files. */
export function getAnalyzedFiles(
  file: t.BabelFile | TemplateFile,
): Iterable<TemplateFile | null>;
/** Whether the current visitor is translating an output. */
export function isTranslating(): boolean;
/** Records a file the current compile read, so a change to it marks the compile stale. */
export function addFileDependency(file: string | TemplateFile): void;
/**
 * A template's supporting files in its directory: of each kind, the first in sorted order named `<name>.<kind>.<ext>`, or
 * `<kind>.<ext>` beside an `index` or `template`, with no `.<ext>` for a kind that has one (`browser.json`).
 */
export function getSupportingFiles<Kind extends string>(
  filename: string,
  kinds: readonly Kind[],
  api: "tags" | "class",
): { [K in Kind]?: string };
