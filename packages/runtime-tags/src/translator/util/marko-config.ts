import type { types as t } from "@marko/compiler";
import {
  getFile,
  getTemplateId,
  type TemplateFile,
} from "@marko/compiler/babel-utils";

export function isOutputHTML() {
  return getMarkoOpts().output === "html";
}

export function isPatch() {
  return getMarkoOpts().patches;
}

export function isOutputDOM() {
  return getMarkoOpts().output === "dom";
}

export function getMarkoOpts() {
  return getFile().markoOpts;
}

export function isOptimize() {
  return getMarkoOpts().optimize;
}

// An optimized id is `_` and a template id (a letter or `$` first): a flush
// that waits for the module leads with the template id (`dom/patches/ready`).
export function getReadyId(
  { filename }: t.BabelFile | TemplateFile = getFile(),
) {
  const markoOpts = getMarkoOpts();
  if (!markoOpts.linkAssets) return undefined;
  return (
    (markoOpts.optimize ? "_" : "ready:") + getTemplateId(markoOpts, filename)
  );
}
