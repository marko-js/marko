// Type assertions the package build checks: each entry stops compiling when a
// declaration drifts from what the compiler actually returns.
import type { SourceMap } from "magic-string";

import type {
  AttributeDefinition,
  getFile,
  loadFileForImport,
  parseTypeArgs,
  parseTypeParams,
  TagDefinition,
  TemplateFile,
} from "./babel-utils";
import type { CompileResult, Config, taglib, types } from "./index";
import type {
  createFileState,
  getAnalyzedFiles,
  isTranslating,
  TranslatorOptions,
} from "./internal/translator";
import type * as helpers from "./src/babel-utils";
import type * as translator from "./src/babel-utils/translator";
import type * as core from "./src/core";
import type * as taglibImplementation from "./src/legacy/taglib";
import type { CachedFile, CompileFile } from "./src/util/compile-file";
import type * as narrow from "./types";

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

export type CompileResultTests = [
  Expect<Equal<CompileResult["code"], string>>,
  // Only a tag library's own `deps` can have a function.
  Expect<
    Equal<
      Extract<
        CompileResult["meta"]["deps"][number],
        { virtualPath: string }
      >["code"],
      string
    >
  >,
  Expect<Equal<CompileResult["ast"], types.File | null>>,
  Expect<Equal<CompileResult["map"], SourceMap | null>>,
  Expect<Equal<CompileResult<{ code: false }>["code"], null>>,
  Expect<Equal<CompileResult<{ code: false; sourceMaps: true }>["map"], null>>,
  Expect<Equal<CompileResult<{ ast: true }>["ast"], types.File>>,
  Expect<Equal<CompileResult<{ sourceMaps: true }>["map"], SourceMap>>,
  Expect<Equal<CompileResult<{ sourceMaps: "both" }>["map"], SourceMap>>,
  Expect<Equal<CompileResult<{ sourceMaps: "inline" }>["map"], null>>,
];

type LegacyKeys =
  | "writeVersionComment"
  | "ignoreUnrecognizedTags"
  | "meta"
  | "code"
  | "ast"
  | "babelConfig"
  | "cache";

// Translator declarations expose the public views of active and cached files.
export type FileTests = [
  Expect<Equal<types.BabelFile["markoOpts"], TranslatorOptions>>,
  Expect<
    Equal<
      Extract<
        | keyof TranslatorOptions
        | keyof core.CompilerOptions
        | keyof core.CompileOptions,
        LegacyKeys
      >,
      never
    >
  >,
  Expect<Equal<TranslatorOptions["linkAssets"], string | undefined>>,
  Expect<Equal<typeof translator.createFileState, typeof createFileState>>,
  Expect<Equal<typeof translator.isTranslating, typeof isTranslating>>,
  Expect<
    ReturnType<typeof translator.getAnalyzedFiles> extends ReturnType<
      typeof getAnalyzedFiles
    >
      ? true
      : false
  >,
  Expect<Equal<ReturnType<typeof getFile>, types.BabelFile>>,
  Expect<
    Equal<
      Parameters<typeof import("./babel-utils").getTemplateId>[0],
      Config | Parameters<typeof helpers.getTemplateId>[0]
    >
  >,
  Expect<Equal<ReturnType<typeof helpers.getFile>, CompileFile>>,
  Expect<Equal<ReturnType<typeof loadFileForImport>, TemplateFile | undefined>>,
  Expect<
    Equal<ReturnType<typeof helpers.loadFileForImport>, CachedFile | undefined>
  >,
  Expect<typeof helpers.getFile extends typeof getFile ? true : false>,
  Expect<
    CompileFile | CachedFile extends Parameters<
      typeof helpers.getTagDefForTagName
    >[0]
      ? true
      : false
  >,
];

export type TaglibTests = [
  Expect<Equal<TagDefinition["html"], boolean | undefined>>,
  Expect<Equal<TagDefinition["isRepeated"], boolean | undefined>>,
  Expect<Equal<AttributeDefinition["dynamicAttribute"], boolean>>,
  Expect<Equal<AttributeDefinition["defaultValue"], unknown>>,
  Expect<
    Equal<
      ReturnType<typeof parseTypeArgs>,
      types.TSTypeParameterInstantiation | [types.MarkoParseError]
    >
  >,
  Expect<
    Equal<
      ReturnType<typeof parseTypeParams>,
      types.TSTypeParameterDeclaration | [types.MarkoParseError]
    >
  >,
];

export type TaglibImplementationTests = [
  Expect<[typeof taglibImplementation] extends [typeof taglib] ? true : false>,
];

export type TypesTests = [
  Expect<
    Equal<narrow.NodePath<narrow.MarkoTag>, types.NodePath<types.MarkoTag>>
  >,
  Expect<Equal<narrow.Scope, types.Scope>>,
  Expect<Equal<typeof narrow.markoTag, typeof types.markoTag>>,
  // Babel's traverse API is types alone: nothing provides it at runtime.
  Expect<Equal<Extract<keyof typeof narrow, "NodePath" | "Scope">, never>>,
];

// A compile's source maps may be objects or their JSON, which bundlers take alike.
export type CoreSourceMapTests = [
  Expect<string extends core.CompileResult["map"] ? true : false>,
  Expect<core.SourceMap extends core.CompileResult["map"] ? true : false>,
  Expect<Equal<core.VirtualFile["map"], core.CompileResult["map"]>>,
  // Rollup's `ExistingRawSourceMap` (and Vite's), and webpack's `RawSourceMap`, which
  // a plugin returns the map as.
  Expect<
    core.SourceMap extends {
      version: number;
      file?: string;
      sourceRoot?: string;
      sources: string[];
      sourcesContent?: string[];
      names: string[];
      mappings: string;
    }
      ? true
      : false
  >,
];

// Node's `fs` is a file system, and so is any object with just the calls the compiler makes.
export type FileSystemTests = [
  Expect<typeof import("fs") extends core.FileSystem ? true : false>,
  Expect<Equal<NonNullable<Config["fileSystem"]>, core.FileSystem>>,
  // Translators read files' stats too, as the Class API's `<include-text>`.
  Expect<
    ReturnType<core.FileSystem["statSync"]> extends { isFile(): boolean }
      ? true
      : false
  >,
  Expect<
    {
      statSync(path: string): {
        isFile(): boolean;
        isDirectory(): boolean;
        mtimeMs: number;
        ctimeMs: number;
      };
      readFileSync(path: string, encoding: "utf8"): string;
      readdirSync(path: string): string[];
    } extends core.FileSystem
      ? true
      : false
  >,
];

export type CoreModuleTests = [
  Expect<"modules" extends keyof core.CompilerOptions ? false : true>,
  Expect<Equal<core.CompileOptions["modules"], "esm" | "cjs" | undefined>>,
];

// What a compile returns is the compiler's: lists read-only, and dependencies opaque.
export type CompileResultCoreTests = [
  Expect<{} extends core.Dependencies ? false : true>,
  Expect<
    core.CompileResult["entries"] extends { push(...items: never[]): number }
      ? false
      : true
  >,
  Expect<
    core.CompileResult["files"] extends { push(...items: never[]): number }
      ? false
      : true
  >,
  Expect<
    core.CompileResult["sideEffectImports"] extends {
      push(...items: never[]): number;
    }
      ? false
      : true
  >,
  Expect<
    core.CompileResult["diagnostics"] extends {
      push(...items: never[]): number;
    }
      ? false
      : true
  >,
];
