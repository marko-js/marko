import { toArray } from "../../common/opt";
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
      | 0
      | string
      | [shellId?: string, patch?: Scope | 0, index?: number];
  }
}

// `0` hides, else the branch's shell id (none where its condition is taken as unchanged),
// what fills it, and its index: the first branch's is left off, as is a lone id's array.
patchers[PatchKey.Branch] = (scope, accessor, entry) => {
  const branchKey = AccessorPrefix.BranchScopes + accessor;
  const liveBranch = scope[branchKey] as BranchScope | undefined;
  const rendererKey = AccessorPrefix.ConditionalRenderer + accessor;
  const [shellId, branchPatch, index = entry ? 0 : -1] = toArray(entry) as [
    string | undefined,
    Scope | 0 | undefined,
    number | undefined,
  ];
  if (index !== (liveBranch ? ((scope[rendererKey] as number) ?? 0) : -1)) {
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
