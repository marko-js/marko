/** The file a relative path names, as a module beside it imports it. */
export function sibling(relative: string) {
  return `./${relative.slice(relative.lastIndexOf("/") + 1)}`;
}
