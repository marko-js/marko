import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  PatchKey,
  type Scope,
} from "../../common/types";
import { setBranch } from "../control-flow";
import { createAndSetupBranch } from "../renderer";
import {
  withCreating,
  patchers,
  patchScope,
  unchangedReadError,
} from "./apply";
import { getContent } from "./shells";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Branch]:
      | number
      | string
      | [Scope, string?]
      | [number, Scope, string?];
  }
}

// Shape-typed conditional entry: bare number = index + 1 (`0` hides),
// bare string = the first branch's shell id, nothing filled, else `[index?, patch (0: none), shellId?]`.
patchers[PatchKey.Branch] = (scope, accessor, entry) => {
  const branchKey = AccessorPrefix.BranchScopes + accessor;
  const liveBranch = scope[branchKey] as BranchScope | undefined;
  const rendererKey = AccessorPrefix.ConditionalRenderer + accessor;
  const current = liveBranch ? ((scope[rendererKey] as number) ?? 0) : -1;
  let index = 0;
  let branchPatch: Scope | 0 | undefined;
  let shellId: string | undefined;
  if (typeof entry === "object") {
    if (typeof entry[0] === "number") {
      [index, branchPatch, shellId] = entry as [number, Scope | 0, string?];
    } else {
      [branchPatch, shellId] = entry as [Scope, string?];
    }
  } else if (typeof entry === "number") {
    index = entry - 1;
  } else {
    shellId = entry;
  }
  if (index !== current) {
    // The page marks every branch a patch may change; only a condition it took as
    // unchanged leaves one unmarked.
    if (MARKO_DEBUG && !scope[accessor]) {
      throw unchangedReadError(
        "changes a branch the page holds no marker for",
        "the `<if>`'s condition",
      );
    }
    setBranch(
      scope,
      accessor,
      ~index ? getContent(shellId) : undefined,
      (global, renderer, scope, parentNode) => {
        // Nested entries fill the branch before it connects (custom elements, a CSP nonce).
        // A created `<html-script>` never runs, as no script a shell parses runs.
        withCreating(
          patchScope,
          branchPatch,
          // Linked here, as `setBranch` links it only once this returns: a nested entry may
          // reach it by a path down from the page root (`getContentAt`, a bind reference).
          (scope[branchKey] = createAndSetupBranch(
            global,
            renderer,
            scope,
            parentNode,
          )),
        );
        return scope[branchKey];
      },
    );
    // Set once the branch is in: a rejected patch leaves the page's index.
    scope[rendererKey] = index;
  } else if (liveBranch) {
    // Linked like one this created, for entries walking up through it.
    liveBranch[AccessorProp.Owner] = scope;
    patchScope(branchPatch, liveBranch);
  }
};
