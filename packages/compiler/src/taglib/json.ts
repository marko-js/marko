import type { FileSystem } from "../util/fs";
import { LookupDependencies } from "./dependencies";
import { stripComments } from "./strip-comments";

/** Props read from a taglib or tag JSON file. */
export type Props = Record<string, unknown>;

export function isProps(value: unknown): value is Props {
  return value !== null && typeof value === "object";
}

/** Reads a taglib or tag JSON file's text, recording it in `deps`. */
export function readJSONText(
  fs: FileSystem,
  path: string,
  deps: LookupDependencies | undefined,
) {
  return deps
    ? LookupDependencies.readFile(deps, path)
    : fs.readFileSync(path, "utf8");
}

/** Parses a taglib or tag JSON file's text, which may have comments. */
export function parseJSON(path: string, json: string): Props {
  try {
    return JSON.parse(stripComments(json));
  } catch (cause) {
    throw new Error(
      `Unable to parse JSON file at path "${path}": ${(cause as Error).message}`,
      { cause },
    );
  }
}
