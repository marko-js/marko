import type { Config } from "@marko/compiler";

import pkg from "../../package.json" with { type: "json" };
import { getCompile } from "./compile-ref.cjs";
import coreTagLib from "./core";
import features from "./util/runtime-features.generated";
import runtimeInfo from "./util/runtime-info";

export const version = pkg.version;

// LLM cheat sheet location, relative to this module. The compiler resolves it
// against the translator's path and points terminal coding agents here on error.
export const cheatsheet = "../../cheatsheet.md";

export const tagDiscoveryDirs = ["tags"];
export const preferAPI = "tags";
export const taglibs: [
  id: string,
  taglib: typeof coreTagLib,
  load: typeof load,
][] = [[coreTagLib.taglibId, coreTagLib, load]];

/**
 * What compiles, by id: a core tag's hook its taglib names, a visitor (`transform`, `analyze`,
 * `translate`) or `entry`. The compiler loads each on first use, so looking
 * tags up loads this module's data alone.
 */
export function load(id: string): unknown {
  return getCompile().load(id);
}

// The output's main entry first: a patch build's is its `patch` entry, the
// runtime with that side of the protocol.
export function getRuntimeEntryFiles(
  output: Config["output"],
  optimize: boolean,
  patches?: boolean,
) {
  const target = output === "html" ? "html" : "dom";
  const runtime = `${runtimeInfo.name}${optimize ? "" : "/debug"}/${target}`;
  const entries = patches ? [`${runtime}/patch`, runtime] : [runtime];
  for (const name of features[target]) {
    if (patches || !name.startsWith("patches/"))
      entries.push(`${runtime}/${name}.feat`);
  }
  return entries;
}

export { createInteropTranslator } from "./interop";

declare module "@marko/compiler/dist/types" {
  // This is extended by individual helpers.
  export interface ProgramExtra {}
  export interface FunctionExpressionExtra {}
  export interface ArrowFunctionExpressionExtra {}
  export interface MarkoTagExtra extends NodeExtra {}
  export interface MarkoTagBodyExtra {}
  export interface MarkoAttributeExtra {}
  export interface MarkoSpreadAttributeExtra {}
  export interface MarkoPlaceholderExtra {}

  export interface Program {
    extra: ProgramExtra & NodeExtra;
  }

  export interface FunctionDeclaration {
    extra?: FunctionDeclarationExtra & NodeExtra;
  }

  export interface FunctionExpression {
    extra?: FunctionExpressionExtra & NodeExtra;
  }

  export interface ArrowFunctionExpression {
    extra?: ArrowFunctionExpressionExtra & NodeExtra;
  }

  export interface MarkoTag {
    extra?: MarkoTagExtra & NodeExtra;
  }

  export interface MarkoTagBody {
    extra?: MarkoTagBodyExtra & NodeExtra;
  }

  export interface MarkoAttribute {
    extra?: MarkoAttributeExtra & NodeExtra;
  }

  export interface MarkoSpreadAttribute {
    extra?: MarkoSpreadAttributeExtra & NodeExtra;
  }

  export interface MarkoPlaceholder {
    extra?: MarkoPlaceholderExtra & NodeExtra;
  }

  export interface ImportDeclaration {
    extra?: ImportDeclarationExtra & NodeExtra;
  }

  export interface ExportNamedDeclaration {
    extra?: ExportNamedDeclarationExtra & NodeExtra;
  }

  export interface ExportAllDeclaration {
    extra?: ExportAllDeclarationExtra & NodeExtra;
  }
}
