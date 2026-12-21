import { getFile, type TemplateFile } from "@marko/compiler/babel-utils";
import type * as t from "@marko/compiler/types";

export function isOutputHTML() {
  return getMarkoOpts().output === "html";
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

export function getReadyId(file: t.BabelFile | TemplateFile) {
  const markoOpts = getMarkoOpts();
  if (!markoOpts.linkAssets) return undefined;
  return (markoOpts.optimize ? "_" : "ready:") + file.metadata.marko.id;
}
