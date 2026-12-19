import { traverse } from "@marko/compiler/internal/babel";

// Compiles of either API can overlap (the legacy API's async ones), so the last one running clears
// Babel's path and scope caches, whose entries for a cached AST keep the file it was analyzed as.
let compiling = 0;

/** Marks a compile as running; `endCompile` must follow, however it ends. */
export function startCompile() {
  compiling++;
}

export function endCompile() {
  if (--compiling === 0) traverse.cache.clear();
}
