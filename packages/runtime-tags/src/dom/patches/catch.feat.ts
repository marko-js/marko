import { withBranches } from "../../common/helpers";
import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  PatchKey,
  RenderDataProp,
  RendererProp,
  type Scope,
  SignalKey,
} from "../../common/types";
import "../catch.feat";
import "./fill.feat";
import "./child.feat";
import { renderCatch, setBranch } from "../control-flow";
import { queueRender, runId } from "../queue";
import { createAndSetupBranch } from "../renderer";
import type { PatchResponse } from "../resume";
import { destroyBranch } from "../scope";
import {
  type Patcher,
  patchers,
  patchScope,
  renderData,
  setupPatchers,
  withCreating,
} from "./apply";
import { getContent } from "./shells";

declare module "../../common/types" {
  interface BranchScope {
    // A caught try's `@catch`: the response whose rendering inside it the try last ignored.
    [AccessorProp.IgnoredResponse]: PatchResponse | undefined;
  }
}
declare module "./apply" {
  interface PatchValues {
    // `0` where the server caught a rejection of a promise the page settles.
    [PatchKey.Catch]: Scope | 0;
  }
}

// A patch creates a `@catch` from its shell and its patch, which stands in for the unsent
// error; the try's catch content names the shell (an empty `@catch`, its own renderer).
patchers[PatchKey.Catch] = withBranches((scope, accessor, value) => {
  const link = AccessorPrefix.BranchScopes + accessor;
  const tryBranch = scope[link] as BranchScope;
  // A caught try keeps the `@catch` it shows and ignores this response inside it, in its later
  // flushes too; one showing its body shows none for a rejection of a promise the page settles
  // (`0`), so the URL loads.
  if (tryBranch[AccessorProp.CatchContent]) {
    if (!value) {
      throw MARKO_DEBUG
        ? new Error(
            "The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.",
          )
        : 0;
    }
    // As `renderCatch` does: a try showing its `@placeholder` is destroyed, its await
    // counter zeroed, and the catch takes the placeholder's place.
    if (tryBranch[AccessorProp.PlaceholderBranch]) {
      tryBranch[AccessorProp.AwaitCounter]!.i = 0;
      scope[link] = tryBranch[AccessorProp.PlaceholderBranch];
      destroyBranch(tryBranch);
    }
    setBranch(
      scope,
      accessor,
      getContent(tryBranch[AccessorProp.CatchContent]()[RendererProp.Id])!,
      (global, renderer, scope, parentNode) => {
        // Its patch fills the `@catch` before it connects, linked first as a created
        // branch is (`patches/branch`), as a client render sets one up with its error.
        withCreating(
          patchScope,
          value,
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
  } else {
    tryBranch[AccessorProp.IgnoredResponse] =
      renderData[RenderDataProp.PatchResponse];
  }
});

// A fill's client state renders what the patch render skips. Its throw, tagged with its run,
// unwinds to the `<try>` body's entry, which routes it: no more of that body applies, as `_try`.
let fillThrew: number | undefined;
let childDepth = 0;
setupPatchers[PatchKey.Fill] = patchers[PatchKey.Fill] = (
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
      // while it waited (its owner destroyed); the root scope has no closest branch. Nor does a
      // later flush's settle inside a caught try that ignored its response.
      scope[AccessorProp.ClosestBranch]?.[AccessorProp.Gen] === 0 ||
        scope[link]?.[AccessorProp.IgnoredResponse] ===
          renderData[RenderDataProp.PatchResponse] ||
        applyChild(scope, link, value);
    } catch (error) {
      if (
        fillThrew !== runId ||
        !(scope[link][AccessorProp.CatchContent] || childDepth < 2)
      )
        throw error;
      fillThrew = 0;
      queueRender(scope[link], renderCatch, SignalKey.SetupThrow, error);
    } finally {
      childDepth--;
    }
  }
)(patchers[PatchKey.Child]!);
