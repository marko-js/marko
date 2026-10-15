import type { MarkoMeta } from "@marko/compiler";

import { compile } from "../util/compile-file";
import { getFile } from "./get-file";

// Shared only with the matching Class and Tags translators.
export { getVirtualPath } from "../taglib/import";
export { cwd } from "../util/environment";
export { emitAsset, resolveVirtualProgram } from "../util/virtual-files";
export {
  createAnalysisState,
  createFileState,
  getAnalyzedFiles,
  getOutputOptions,
  isTranslating,
} from "./get-file";
export { resolveEntryImport } from "./imports";
export { loadModule, resolveModule } from "./modules";
export { addFileDependency, getSupportingFiles } from "./taglib";
export { resolvePackageImport } from "./tags";

// Older integrations read the imports by request on the legacy result.
export function recordAssetImport(request: string) {
  const file = getFile();
  if (file[compile].context.legacy) {
    const meta: MarkoMeta & { assetImports?: Set<string> } =
      file.metadata.marko;
    (meta.assetImports ??= new Set()).add(request);
  }
}
