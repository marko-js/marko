import path from "path";

import type { FileSystem } from "../util/fs";
import {
  CompileDependencies,
  entryIndex,
  type State,
  stateOf,
} from "./dependencies";
import { Registry, type Translator } from "./lookup";
import markoHTMLTaglib from "./marko-html.json" with { type: "json" };
import markoMathTaglib from "./marko-math.json" with { type: "json" };
import markoSVGTaglib from "./marko-svg.json" with { type: "json" };
import type { TaglibEntry } from "./taglib";

export const builtinTaglibs: TaglibEntry[] = [
  [markoHTMLTaglib["taglib-id"], markoHTMLTaglib],
  [markoSVGTaglib["taglib-id"], markoSVGTaglib],
  [markoMathTaglib["taglib-id"], markoMathTaglib],
];
const noneExcluded = new Set<string>();

export type CreateRegistry = (
  state: State,
  translator: Translator,
  onError?: (err: Error) => void,
) => Registry;

export function getRegistry(
  translator: Translator | undefined,
  fileSystem: FileSystem,
  create: CreateRegistry = createProjectRegistry,
  onError?: (err: Error) => void,
) {
  if (!translator || !Array.isArray(translator.taglibs)) {
    throw new Error(
      "@marko/compiler: Invalid translator provided to buildLookup(dir, translator)",
    );
  }

  const state = stateOf(fileSystem);
  let registry = state.registries.get(translator);
  if (!registry || registry.stale) {
    registry = create(state, translator, onError);
    state.registries.set(translator, registry);
  }
  return registry;
}

function createProjectRegistry(state: State, translator: Translator) {
  return new Registry(
    state,
    translator,
    builtinTaglibs,
    undefined,
    noneExcluded,
    noneExcluded,
  );
}

export function readSupportingFiles<Kind extends string>(
  dependencies: CompileDependencies,
  filename: string,
  kinds: readonly Kind[],
  api: "tags" | "class",
) {
  const name = getTemplateName(filename);
  const isEntry = isEntryTemplate(name, api);
  const names = supportingNames(name, isEntry, kinds);
  const entries = CompileDependencies.addDirectory(
    dependencies,
    path.dirname(filename),
    names,
  );
  const files: { [K in Kind]?: string } = {};
  for (let i = 0; i < names.length; i++) {
    // An entry asks for two names per kind, the prefixed name and the bare one.
    const kind = kinds[isEntry ? i >> 1 : i];
    const prefix = kind.includes(".") ? names[i] : names[i] + ".";
    for (let j = entryIndex(entries, prefix); j < entries.length; j++) {
      const entry = entries[j];
      if (!entry.startsWith(prefix)) break;
      // A more specific kind may claim this file first.
      if (matchFile(files, name, isEntry, entry, kinds) === kind) break;
    }
  }
  return files;
}

/** Match adjacent files in a directory listing without reading the filesystem. */
export function matchSupportingFiles<Kind extends string>(
  filename: string,
  entries: readonly string[],
  kinds: readonly Kind[],
  api: "tags" | "class",
): { [K in Kind]?: string } {
  const name = getTemplateName(filename);
  const isEntry = isEntryTemplate(name, api);
  const files: { [K in Kind]?: string } = {};
  for (const entry of entries) matchFile(files, name, isEntry, entry, kinds);
  return files;
}

function isEntryTemplate(name: string, api: "tags" | "class") {
  return name === "index" || (api === "class" && name === "template");
}

function matchFile<Kind extends string>(
  files: { [K in Kind]?: string },
  name: string,
  isEntry: boolean,
  entry: string,
  kinds: readonly Kind[],
) {
  const kind =
    (entry[name.length] === "." &&
      entry.startsWith(name) &&
      kindOf(entry, name.length + 1, kinds)) ||
    (isEntry ? kindOf(entry, 0, kinds) : undefined);
  if (kind) {
    const found = files[kind];
    if (found === undefined || entry < found) files[kind] = entry;
    return kind;
  }
}

// The names a template's supporting files have, each alone or with an extension.
function supportingNames(
  name: string,
  isEntry: boolean,
  kinds: readonly string[],
) {
  const names: string[] = [];
  for (const kind of kinds) {
    names.push(name + "." + kind);
    if (isEntry) names.push(kind);
  }
  return names;
}

const extensionReg = /^\w+$/;

// The kind `entry` names from `start`: one followed by `.<ext>`, or one with its own extension.
function kindOf<Kind extends string>(
  entry: string,
  start: number,
  kinds: readonly Kind[],
) {
  for (const kind of kinds) {
    if (entry.startsWith(kind, start)) {
      const end = start + kind.length;
      if (
        kind.includes(".")
          ? end === entry.length
          : entry[end] === "." && extensionReg.test(entry.slice(end + 1))
      ) {
        return kind;
      }
    }
  }
}

// A template's file name without its extension or arc flags (https://github.com/eBay/arc):
// `foo[mobile].bar.marko` is named `foo.bar`.
function getTemplateName(filename: string) {
  const start = filename.lastIndexOf(path.sep) + 1;
  const leftDot = filename.indexOf(".", start);
  if (leftDot === -1) return filename.slice(start);
  const rightDot = filename.lastIndexOf(".");
  const closeBracket = leftDot - 1;
  if (filename[closeBracket] === "]") {
    const openBracket = filename.lastIndexOf("[", closeBracket);
    if (openBracket > start) {
      return (
        filename.slice(start, openBracket) + filename.slice(leftDot, rightDot)
      );
    }
  }
  return filename.slice(start, rightDot);
}
