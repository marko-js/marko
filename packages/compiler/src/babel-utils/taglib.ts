import { readSupportingFiles } from "../taglib";
import { CompileDependencies } from "../taglib/dependencies";
import { compile, type FileAnalysis } from "../util/compile-file";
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
export function addFileDependency(filename: string) {
  const file = getFile();
  // Entry traversal also reaches templates whose loads already recorded the read.
  if (!file[compile].loadedFiles?.get(filename)) {
    CompileDependencies.addFile(file[compile].dependencies, filename);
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
