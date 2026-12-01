/**
 * `to` relative to `from`'s directory, `/` separated. Both are absolute, normalized and on
 * one drive, so only a POSIX path starts with `/`, and both share its separator.
 */
export function relativePath(from: string, to: string) {
  const sep = from[0] === "/" ? "/" : "\\";
  // Through the last separator the two share: the directory both are in. A Windows
  // drive letter may differ in case, naming the same drive.
  let i = sep === "\\" && from[0].toLowerCase() === to[0].toLowerCase() ? 1 : 0;
  let shared = 0;
  for (; i < from.length && from[i] === to[i]; i++) {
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

/** The file a path from {@link relativePath} names, as a module beside it imports it. */
export function sibling(relative: string) {
  return `./${relative.slice(relative.lastIndexOf("/") + 1)}`;
}
