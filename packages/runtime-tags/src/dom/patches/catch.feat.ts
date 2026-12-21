import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  PatchKey,
  type Scope,
  SignalKey,
} from "../../common/types";
import "../catch.feat";
import "./fill.feat";
import "./child.feat";
import { renderCatch, setBranch } from "../control-flow";
import { queueRender, runId } from "../queue";
import { createAndSetupBranch, type Renderer } from "../renderer";
import { destroyBranch } from "../scope";
import { type Patcher, patchers, patchScope, withCreating } from "./apply";
import { getContent } from "./shells";

declare module "./apply" {
  interface PatchValues {
    // `0` where the server caught a rejection of a promise the page settles, none of the
    // members where the `@catch` has no content.
    [PatchKey.Catch]: [catchId?: string, patch?: Scope] | 0;
  }
}

// Each server error creates its own catch, including consecutive failures.
patchers[PatchKey.Catch] = (scope, accessor, value) => {
  const link = AccessorPrefix.BranchScopes + accessor;
  const tryBranch = scope[link] as BranchScope;
  // The page owns the promise. Only a catch it already shows can take this rejection.
  if (!value) {
    if (tryBranch?.[AccessorProp.CatchContent])
      throw MARKO_DEBUG
        ? new Error(
            "The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.",
          )
        : 0;
  } else {
    // As in renderCatch, late chunks must never restore the discarded body.
    if (tryBranch?.[AccessorProp.PlaceholderBranch]) {
      const counter = tryBranch[AccessorProp.AwaitCounter]!;
      counter.c = (_?: never) => 1;
      counter.m = counter.i = 0;
      scope[link] = tryBranch[AccessorProp.PlaceholderBranch];
      destroyBranch(tryBranch);
    }
    const [catchId, patch] = value;
    setBranch(
      scope,
      accessor,
      (catchId && getContent(catchId)) as Renderer | undefined,
      (global, renderer, scope, parentNode) => {
        // Its patch fills the `@catch` before it connects, linked first as a created
        // branch is (`patches/branch`), as a client render sets one up with its error.
        withCreating(
          patchScope,
          patch,
          (scope[link] = createAndSetupBranch(
            global,
            renderer,
            scope,
            parentNode,
          )),
        );
        return scope[link];
      },
    );
  }
};

// A fill's client state renders what the patch render skips. Its throw, tagged with its run,
// unwinds to the `<try>` body's entry, which routes it: no more of that body applies, as `_try`.
let fillThrew: number | undefined;
let childDepth = 0;
patchers[PatchKey.Fill] = (
  (applyFill: Patcher<typeof PatchKey.Fill>): typeof applyFill =>
  (scope, key, value) => {
    try {
      applyFill(scope, key, value);
    } catch (error) {
      fillThrew = runId;
      throw error;
    }
  }
)(patchers[PatchKey.Fill]!);
// A child entry whose scope has a `@catch` (a `<try>` body) routes it, as does the outermost one
// (a body the document still streams applies alone); which of several shows is unspecified.
patchers[PatchKey.Child] = (
  (applyChild: Patcher<typeof PatchKey.Child>): typeof applyChild =>
  (scope, link, value) => {
    childDepth++;
    try {
      // A body the document still streams applies nothing once a client throw caught its `<try>`
      // while it waited (its owner destroyed); the root scope has no closest branch.
      if (scope[AccessorProp.ClosestBranch]?.[AccessorProp.Gen] === 0) return;
      if (Array.isArray(value)) {
        if (!scope[link]?.[AccessorProp.CatchContent]) {
          if (value[1] === 1) return;
          if (!value[1])
            throw MARKO_DEBUG
              ? new Error(
                  "The page needs the document to restore a caught `<try>` body.",
                )
              : 0;
          patchers[PatchKey.TryBody]!(
            scope,
            link.slice(AccessorPrefix.BranchScopes.length),
            value[1],
          );
        }
        value = value[0];
      }
      applyChild(scope, link, value);
    } catch (error) {
      if (
        fillThrew !== runId ||
        !(scope[link]?.[AccessorProp.CatchContent] || childDepth < 2)
      )
        throw error;
      fillThrew = 0;
      queueRender(scope[link], renderCatch, SignalKey.SetupThrow, error);
    } finally {
      childDepth--;
    }
  }
)(patchers[PatchKey.Child]!);
