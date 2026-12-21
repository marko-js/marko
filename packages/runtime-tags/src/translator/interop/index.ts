import type { Config } from "@marko/compiler";

import * as translate6 from "..";
import { getCompile } from "../compile-ref.cjs";

type TagDef = Record<string, unknown>;
type Taglibs = [
  taglibId: string,
  taglib: Record<string, unknown>,
  load?: (id: string) => unknown,
][];
/**
 * A hook the merged taglibs name by `interop:<index>`: a taglib's visitors or a tag's hook,
 * and each translator's, its object or the id its own `load` gives it by.
 */
export type MergedHook = [
  kind: "visitor" | "visit",
  hook5: unknown,
  hook6: unknown,
  load5: Load | undefined,
  load6: Load | undefined,
];
type Load = (id: string) => unknown;

// The out-global migration, a Tags template's alone, as its merged hook gives it.
export const OUT_GLOBAL = "interop:out-global";

export function createInteropTranslator(translate5: any) {
  const hooks: MergedHook[] = [];
  const loaded = new Map<string, unknown>();
  // Its visitors and merged hooks, each merged on first use, once.
  const load = (id: string): unknown => {
    if (loaded.has(id)) return loaded.get(id);
    const value = getCompile().interop.load(id, translate5, translate6, hooks);
    loaded.set(id, value);
    return value;
  };
  // `cheatsheet` is deliberately not forwarded: it documents Marko 6 syntax,
  // so surfacing it on v5/interop compiles would point agents at the wrong guidance.
  return {
    version: translate5.version ?? "0.0.0",
    preferAPI: translate5.preferAPI,
    tagDiscoveryDirs: [
      ...translate6.tagDiscoveryDirs,
      ...translate5.tagDiscoveryDirs,
    ],
    classTaglibs: translate5.classTaglibs,
    // Resolved by the compiler, which loads them after both translators'
    // taglibs and keeps their hooks' paths.
    optionalTaglibs: translate5.optionalTaglibs,
    taglibs: mergeTaglibs(
      translate5.taglibs,
      (translate6.taglibs as Taglibs).concat([
        ["marko-interop", { migrate: OUT_GLOBAL }],
      ]),
      hooks,
      load,
    ),
    getRuntimeEntryFiles(
      output: Config["output"],
      optimize: boolean,
      patches?: boolean,
    ) {
      return [
        // A patch build compiles no class API template (`isTagsAPI`).
        ...(patches ? [] : translate5.getRuntimeEntryFiles(output, optimize)),
        ...translate6.getRuntimeEntryFiles(output, optimize, patches),
      ];
    },
    load,
  };
}

// Each taglib of either, its hooks merged under ids the interop's `load` gives.
function mergeTaglibs(
  libs5: Taglibs,
  libs6: Taglibs,
  hooks: MergedHook[],
  load: (id: string) => unknown,
) {
  const libs5Map = new Map(
    libs5.map(([id, props, load]) => [id, [props, load] as const]),
  );
  const libs6Map = new Map(
    libs6.map(([id, props, load]) => [id, [props, load] as const]),
  );
  const merged: Taglibs = [];

  for (const taglibId of new Set([...libs5Map.keys(), ...libs6Map.keys()])) {
    merged.push([
      taglibId,
      mergeObjects(
        libs5Map.get(taglibId)?.[0],
        libs6Map.get(taglibId)?.[0],
        (key: string, value5: unknown, value6: unknown) =>
          mergeTaglibValue(key, value5, value6, hooks, [
            libs5Map.get(taglibId)?.[1],
            libs6Map.get(taglibId)?.[1],
          ]),
      ),
      load,
    ]);
  }

  return merged;
}

// Each translator's loader for the hooks its taglib names by id.
type Loads = [load5: Load | undefined, load6: Load | undefined];

function mergeTaglibValue(
  key: string,
  value5: unknown,
  value6: unknown,
  hooks: MergedHook[],
  loads: Loads,
) {
  switch (key) {
    case "migrate":
    case "analyze":
    case "transform":
    case "translate":
      return mergedHook(hooks, "visitor", value5, value6, loads);
    default:
      if (key[0] === "<") {
        return mergeTagDef(
          value5 as TagDef | undefined,
          value6 as TagDef | undefined,
          hooks,
          loads,
        );
      }
      return value5 ?? value6;
  }
}

function mergeTagDef(
  def5: TagDef | undefined,
  def6: TagDef | undefined,
  hooks: MergedHook[],
  loads: Loads,
) {
  return mergeObjects(
    normalizeTagDef(def5),
    normalizeTagDef(def6),
    (key: string, value5: unknown, value6: unknown) =>
      mergeTagDefValue(key, value5, value6, hooks, loads),
  ) as TagDef;
}

function mergeTagDefValue(
  key: string,
  value5: unknown,
  value6: unknown,
  hooks: MergedHook[],
  loads: Loads,
) {
  switch (key) {
    case "parse":
    case "migrate":
    case "transform":
    case "analyze":
    case "translate":
      return mergedHook(hooks, "visit", value5, value6, loads);
    default:
      return value5 ?? value6;
  }
}

// The id the interop's `load` merges the two hooks by, when either has one.
function mergedHook(
  hooks: MergedHook[],
  kind: MergedHook[0],
  value5: unknown,
  value6: unknown,
  [load5, load6]: Loads,
) {
  return value5 === undefined && value6 === undefined
    ? undefined
    : `interop:${hooks.push([kind, value5, value6, load5, load6]) - 1}`;
}

export function mergeObjects<
  A,
  B,
  K extends keyof (B & {}) | keyof (A & {}),
  R,
>(
  a: A,
  b: B,
  cb: (
    key: K,
    aValue: K extends keyof (A & {}) ? (A & {})[K] : undefined,
    bValue: K extends keyof (B & {}) ? (B & {})[K] : undefined,
  ) => R,
): Record<K, R> {
  const merged: any = {};
  // The taglib loader dispatches on key presence, so a key that merged to
  // nothing is omitted rather than handed over as a hook it cannot call.
  const assign = (key: unknown, aValue: unknown, bValue: unknown) => {
    const value = (cb as any)(key, aValue, bValue);
    if (value !== undefined) merged[key as string] = value;
  };

  for (const key in a) {
    assign(key, a[key], (b as any)?.[key]);
  }

  for (const key in b) {
    if (!a || !(key in (a as any))) {
      assign(key, undefined, b[key]);
    }
  }

  return merged;
}

function normalizeTagDef<T extends Record<string, unknown> | undefined>(
  tagDef: T,
): T {
  if (tagDef) {
    const normalized = {} as T & {};

    for (const key in tagDef) {
      normalized[normalizeTagDefKey(key) as keyof T & string] = tagDef[key];
    }

    return normalized;
  }

  return undefined as T;
}

function normalizeTagDefKey(key: string) {
  switch (key) {
    case "code-generator":
    case "codeGenerator":
      return "translate";
    case "migrator":
      return "migrate";
    case "node-factory":
    case "nodeFactory":
      return "parse";
    case "parse-options":
      return "parseOptions";
    case "transformer":
      return "transform";
    default:
      return key;
  }
}
