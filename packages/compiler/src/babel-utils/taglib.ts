import { readSupportingFiles } from "../taglib";
import { CompileDependencies } from "../taglib/dependencies";
import {
  compile,
  type CachedFile,
  type FileAnalysis,
  writableLoadedFiles,
} from "../util/compile-file";
import { getFile } from "./get-file";

export function getTaglibLookup(file: FileAnalysis) {
  return file[compile].analysis.lookup;
}

export function getTagDefForTagName(file: FileAnalysis, tagName: string) {
  const tagDef = getTaglibLookup(file).getTag(tagName);
  if (tagDef) CompileDependencies.addTag(file[compile].dependencies, tagDef);
  return tagDef;
}

/** Records a file the current compile read, so a change to it marks the compile stale. */
export function addFileDependency(file: string | CachedFile) {
  const state = getFile()[compile];
  const filename = typeof file === "string" ? file : file.filename;
  if (state.loadedFiles?.get(filename)) return;
  CompileDependencies.addFile(state.dependencies, filename);
  // A legacy entry also watches Class templates reached through another template's analysis.
  if (
    state.context.legacy &&
    typeof file !== "string" &&
    file.metadata.marko.api === "class"
  ) {
    writableLoadedFiles(state).set(filename, file);
  }
}

export function getSupportingFiles<Kind extends string>(
  filename: string,
  kinds: readonly Kind[],
  api: "tags" | "class",
) {
  return readSupportingFiles(
    getFile()[compile].dependencies,
    filename,
    kinds,
    api,
  );
}
