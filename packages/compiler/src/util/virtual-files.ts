import path from "path";

import { generator, types as t } from "@marko/compiler/internal/babel";

import { getFile, getOutputOptions } from "../babel-utils/get-file";
import { resolveEntryImport } from "../babel-utils/imports";
import type { VirtualFile } from "../core";
import { toCommonJS } from "../pipeline/commonjs";
import { getVirtualPath, virtualQuery } from "../taglib/import";
import { compile, type CompileFile } from "./compile-file";

// Each output can use a different resolver for the same analyzed style.
export function emitAsset(
  filename: string,
  suffix: string,
  code: string,
  map?: VirtualFile["map"],
) {
  const file = getFile();
  const resolve = getOutputOptions().resolveVirtualDependency;
  if (resolve === extract) {
    const id = filename + virtualQuery + suffix;
    addFile(file, { id, code, map: map || null });
    return getVirtualPath(file.filename, id);
  }
  const request = resolve?.(filename, {
    virtualPath: `./${path.basename(filename)}${suffix}`,
    code,
    map,
  });
  if (request)
    return filename === file.filename
      ? request
      : resolveEntryImport({ filename }, request);
}

function addFile(file: CompileFile, part: VirtualFile) {
  const files = (file[compile].virtualFiles ||= new Map());
  const previous = files.get(part.id);
  if (!previous) files.set(part.id, part);
  else if (previous.code !== part.code)
    throw new Error(`Conflicting generated modules for "${part.id}".`);
}

export function extract(
  from: string,
  {
    virtualPath,
    code,
    map,
  }: { virtualPath: string; code: string; map?: VirtualFile["map"] },
  sideEffectImports?: string[],
) {
  const end = virtualPath.lastIndexOf(".marko") + 6;
  if (
    (virtualPath[0] !== "." && !path.isAbsolute(virtualPath)) ||
    end === 5 ||
    virtualPath[end] !== "."
  ) {
    throw new Error(
      `@marko/compiler/core: an extracted file needs a relative or absolute template path and suffix, received "${virtualPath}" from ${path.basename(from)}.`,
    );
  }
  const template = virtualPath.slice(0, end);
  const file = getFile();
  let mode = "";
  if (virtualPath.endsWith(".js")) {
    const { output, entry, modules, hot } = getOutputOptions();
    if (output === "hydrate") mode = ".client";
    if (modules === "cjs") mode += ".cjs";
    if (hot && (output === "hydrate" || entry === "load")) mode += ".hot";
  }
  const query = virtualQuery + mode + virtualPath.slice(end);
  const id = path.resolve(path.dirname(from), template) + query;
  addFile(
    file,
    sideEffectImports
      ? { id, code, map: null, sideEffectImports }
      : { id, code, map: map || null },
  );
  return template + query;
}

export function resolveVirtualProgram(
  virtualPath: string,
  statements: t.Statement[],
) {
  const file = getFile();
  const { resolveVirtualDependency, modules } = getOutputOptions();
  const program = t.program(statements);
  let effects;
  if (resolveVirtualDependency === extract) {
    effects = getSideEffectImports(program);
    if (modules === "cjs") toCommonJS(file, program);
  }
  const { code } = generator(program, {
    ...file.opts.generatorOpts,
    sourceMaps: false,
  });
  if (effects) return extract(file.filename, { virtualPath, code }, effects);
  const request = resolveVirtualDependency?.(file.filename, {
    virtualPath,
    code,
  });
  if (!request)
    throw new Error(
      `@marko/compiler: "resolveVirtualDependency" must return a non-empty import path for "${virtualPath}".`,
    );
  return request;
}

// The requests a tree-shaking build keeps the effects of: those imported for
// their effects alone, and those a translator flags with `extra.sideEffects`.
export function getSideEffectImports(program: t.Program) {
  let imports: string[] | undefined;
  for (const node of program.body) {
    if (
      (node.type === "ImportDeclaration" ||
        (node.type === "ExportNamedDeclaration" && node.source)) &&
      (!node.specifiers.length ||
        (node.extra as { sideEffects?: boolean } | undefined)?.sideEffects)
    ) {
      (imports ||= []).push(node.source!.value);
    }
  }

  return imports;
}
