import path from "path";

const { sep } = path;

/**
 * `to` relative to `from`'s directory, as a module placed beside `to` is imported:
 * `resolveRelativePath` would name a template in another package by that package,
 * which resolves somewhere else entirely. Both are absolute and normalized.
 */
export function relativePath(from: string, to: string) {
  // Through the last separator the two share: the directory both are in.
  let shared = 0;
  for (let i = 0; i < from.length && from[i] === to[i]; i++) {
    if (from[i] === sep) shared = i + 1;
  }
  let up = "";
  for (
    let i = from.indexOf(sep, shared);
    i !== -1;
    i = from.indexOf(sep, i + 1)
  ) {
    up += "../";
  }
  const down = to.slice(shared);
  return (up || "./") + (sep === "/" ? down : down.replaceAll(sep, "/"));
}
