import type * as t from "@marko/compiler/types";

import {
  compile,
  type Analysis,
  type CompileFile,
  type CompileState,
  type FileAnalysis,
  type MarkoOpts,
} from "../util/compile-file";

let currentFile: CompileFile | undefined;

// A path can belong to a different template than the one currently being compiled.
export function getPathFile(path: t.NodePath) {
  return path.hub.file as CompileFile;
}

export function getFile() {
  if (currentFile) {
    return currentFile;
  }

  throw new Error("Unable to access Marko File outside of a compilation");
}

export function getProgram() {
  if (currentFile) {
    return currentFile.path;
  }

  throw new Error("Unable to access Marko Program outside of a compilation");
}

export function isTranslating() {
  return getFile()[compile].stage === "translate";
}

export function getOutputOptions() {
  const file = getFile();
  if (file[compile].stage !== "translate") {
    throw new Error("Output options are only available during translation.");
  }
  return file.markoOpts as MarkoOpts;
}

export function getAnalyzedFiles(file: FileAnalysis) {
  return file[compile].analysis.analyzedFiles.values();
}

/** Shared by a template, its outputs and templates that loaded it. */
export function createAnalysisState<T extends {}>(init: () => T) {
  const key = Symbol();
  return (file: FileAnalysis) => {
    const analysis: Analysis & { [key]?: T } = file[compile].analysis;
    return (analysis[key] ??= init());
  };
}

/** One private key per accessor. The state goes with the pass, even on failure. */
export function createFileState<T extends {}>(init: (file: t.BabelFile) => T) {
  const key = Symbol();
  return () => {
    const file = getFile();
    const state: CompileState & { [key]?: T } = file[compile];
    return (state[key] ??= init(file));
  };
}

export function getFileInternal() {
  return currentFile;
}

export function setFileInternal(file: CompileFile | undefined) {
  currentFile = file;
}
