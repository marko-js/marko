import { getFile } from "@marko/compiler/babel-utils";
import {
  emitAsset,
  recordAssetImport,
} from "@marko/compiler/internal/translator";
import type * as t from "@marko/compiler/types";
import { SourceMap } from "magic-string";

export type Asset =
  | string
  | {
      filename: string;
      suffix: string;
      code: string;
      map?: SourceMap;
    };

declare module "@marko/compiler/dist/types" {
  export interface ProgramExtra {
    /** An entry may need assets from templates only the server renders. */
    assets?: Asset[];
  }
}

export function addAssetImport(asset: Asset) {
  const file = getFile();
  (file.ast.program.extra.assets ??= []).push(asset);
  if (typeof asset === "string") recordAssetImport(asset);
}

// Keep the generated import in output metadata and its source in the cached analysis.
export function emitAssetImport(asset: Asset) {
  if (typeof asset === "string") return asset;
  const { filename, suffix, code, map } = asset;
  // Bundlers can rewrite the map in place. Share only the encoded strings.
  const request = emitAsset(
    filename,
    suffix,
    code,
    map &&
      new SourceMap({
        file: map.file,
        sources: map.sources.slice(),
        sourcesContent: map.sourcesContent?.slice(),
        names: map.names.slice(),
        mappings: map.mappings,
      }),
  );
  if (request) recordAssetImport(request);
  return request;
}

export function isClientAssetImport(file: t.BabelFile, request: string) {
  const { hydrateIncludeImports } = file.markoOpts;
  return typeof hydrateIncludeImports === "function"
    ? hydrateIncludeImports(request)
    : !!hydrateIncludeImports?.test(request);
}
