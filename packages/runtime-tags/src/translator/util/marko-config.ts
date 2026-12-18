import {
  getFile,
  getTemplateId,
  type TemplateFile,
} from "@marko/compiler/babel-utils";
import { getOutputOptions } from "@marko/compiler/internal/translator";
import type * as t from "@marko/compiler/types";

import { getIdError } from "../../common/errors";

export function validateRuntimeId() {
  const { runtimeId } = getMarkoOpts();
  if (runtimeId) {
    const error = getIdError("runtimeId", runtimeId);
    if (error) throw getFile().path.buildCodeFrameError(error);
  }
}

export function isOutputHTML() {
  return getOutputOptions().output === "html";
}

export function isOutputDOM() {
  return getOutputOptions().output === "dom";
}

export function getMarkoOpts() {
  return getFile().markoOpts;
}

export function isOptimize() {
  return getMarkoOpts().optimize;
}

export function getReadyId(
  { filename }: t.BabelFile | TemplateFile = getFile(),
) {
  const markoOpts = getMarkoOpts();
  if (!markoOpts.linkAssets) return undefined;
  return (
    (markoOpts.optimize ? "_" : "ready:") + getTemplateId(markoOpts, filename)
  );
}
