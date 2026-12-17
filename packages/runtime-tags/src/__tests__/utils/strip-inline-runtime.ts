import * as optimizeRuntimes from "@marko/runtime-tags/html/inlined-runtimes";
import * as debugRuntimes from "@marko/runtime-tags/html/inlined-runtimes.debug";

export const stripDebugRuntime = makeStripper(debugRuntimes);
export const stripOptimizeRuntime = makeStripper(optimizeRuntimes);

function makeStripper(
  runtimes: typeof debugRuntimes | typeof optimizeRuntimes,
) {
  const escapedVisits = escapeHTML(runtimes.VISITS_RUNTIME_CODE);
  const escapedWalker = escapeHTML(runtimes.WALKER_RUNTIME_CODE);
  const escapedReorder = escapeHTML(runtimes.REORDER_RUNTIME_CODE);
  return (str: string) =>
    str
      .replaceAll(escapedVisits, "VISITS_RUNTIME")
      .replaceAll(runtimes.VISITS_RUNTIME_CODE, "VISITS_RUNTIME")
      .replaceAll(escapedWalker, "WALKER_RUNTIME")
      .replaceAll(escapedReorder, "REORDER_RUNTIME")
      .replaceAll(runtimes.WALKER_RUNTIME_CODE, "WALKER_RUNTIME")
      .replaceAll(runtimes.REORDER_RUNTIME_CODE, "REORDER_RUNTIME");
}

function escapeHTML(str: string): string {
  return str.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
