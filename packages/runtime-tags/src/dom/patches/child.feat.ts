import {
  AccessorPrefix,
  AccessorProp,
  PatchKey,
  type Scope,
} from "../../common/types";
import { runId } from "../queue";
import {
  patchers,
  patchScope,
  unchangedReadError,
  withCreating,
} from "./apply";

declare module "./apply" {
  interface PatchValues {
    // A caught try restores from setup ids, waits on 1 or loads the document
    // when the body succeeds without a renderer.
    [PatchKey.Child]: Scope | 0 | [Scope, (string[] | 1)?];
  }
}

// Pairs a custom tag's child, live at the same accessor, with its patch;
// boundary features unwrap their own entries before delegating here.
patchers[PatchKey.Child] = (scope, accessor, value) => {
  const child = scope[accessor] as Scope;
  // Only a patch from another build (or a pairing bug) names a missing child;
  // the next line then throws, which rejects the patch. A branch under a node the
  // scope does not hold is a dynamic tag the page renders otherwise (in debug, a
  // native tag's node accessor names its tag).
  if (MARKO_DEBUG && !child) {
    throw accessor.startsWith(AccessorPrefix.BranchScopes) &&
      !scope[accessor.slice(AccessorPrefix.BranchScopes.length)]
      ? unchangedReadError(
          "renders content under a node the page does not hold",
          "a dynamic tag's name",
        )
      : new Error(
          `No live child scope for "${accessor}" (scope gen ${scope[AccessorProp.Gen]}, keys: ${Object.keys(scope).join(" ")}).`,
        );
  }
  child[AccessorProp.Owner] ??= scope;
  // A scope this flush's shell walk created is bare (no render set it up):
  // its entries create, like the branch's own; a live one pairs.
  if (child[AccessorProp.Gen] === runId) {
    withCreating(patchScope, value as Scope, child);
  } else {
    patchScope(value as Scope, child);
  }
};
