import { encodeAccessor } from "../../common/helpers";
import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  PatchKey,
  PatchPendingProp,
  PatchResponseProp,
  RenderDataProp,
  type Scope,
} from "../../common/types";
import { onAbort } from "../abort-signal";
import {
  _await_promise,
  findTryWithPlaceholder,
  setPendingPatchValue,
} from "../control-flow";
import { queueAsyncRender, queueEffect } from "../queue";
import "./child.feat";
// A row's await settling after its loop's flush, in any template below the
// loop, re-links the row at its index.
import "./loop-item.feat";
import { createBranch, setupBranch } from "../renderer";
import { collectScopes } from "../scope";
import {
  applyInFlush,
  flushWait,
  holdReset,
  installBindRefWait,
  patchers,
  renderData,
  setupPatchers,
} from "./apply";
import { installSetupEntry } from "./setup-entry";
import { getContent } from "./shells";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.AwaitBody]: string[];
  }
}

// A flush's pending value: the client awaits it as its own, through the
// same count, and the flush's settle resolves it within that flush's run.
type PatchPending = { [PatchPendingProp.Resolve]: () => void };
const pendingPatchValue = {
  then: (resolve: () => void): PatchPending => ({
    [PatchPendingProp.Resolve]: resolve,
  }),
};

setPendingPatchValue(pendingPatchValue);

setupPatchers[PatchKey.Pending] = patchers[PatchKey.Pending] = (
  scope,
  accessor,
) => {
  // This await now updates from the server: its value supersedes a client one.
  const pend = (_?: never) =>
    _await_promise(MARKO_DEBUG ? accessor : encodeAccessor(accessor))(
      scope,
      pendingPatchValue,
    );
  // The walk has not reached this await: the document keeps its pending UI until
  // the body lands, as a deferred value would, unless a settle or a catch drops it.
  if (!scope[AccessorPrefix.BranchScopes + accessor] && !scope[accessor]) {
    const deferred = (scope[AccessorPrefix.Promise + accessor] = {
      [PatchPendingProp.Resolve]: (_?: never) =>
        (scope[AccessorPrefix.Promise + accessor] = 0),
    });
    return onStreamLanded(
      scope,
      (_?: never) =>
        deferred === scope[AccessorPrefix.Promise + accessor] && pend(),
    );
  }
  // A body holding the submitted form holds its reset until its flush.
  holdReset(scope, accessor);
  // A settle deferred behind a pending body applies this patch too (pending again
  // settles twice), so a streamed value shows the earlier patch's until it lands.
  if (
    !scope[AccessorPrefix.TryBranch + accessor] ||
    scope[AccessorPrefix.Promise + accessor]
  ) {
    pend();
  }
};

// The parent shell names the body. Wait for its child entry before
// creating it so setup and the inputs it needs arrive together.
installSetupEntry(
  PatchKey.AwaitBody,
  (scope, accessor, [id]) =>
    (scope[AccessorPrefix.ConditionalRenderer + accessor] = id),
);

// Runs `fn` in an effect once the reorder's walk links the body of the streaming
// try holding `scope`, after the fns queued on that try before it.
function onStreamLanded(
  scope: Scope,
  fn: (_?: never) => void,
  behind?: 1,
): undefined {
  // A custom tag's child the walk has not reached links to its branch only
  // through its owners.
  while (!scope[AccessorProp.ClosestBranch]) {
    if (MARKO_DEBUG && !scope[AccessorProp.Owner]) {
      if (behind) {
        throw new Error(
          "A bind reference's path missed a scope outside any body the document still streams.",
        );
      }
      break;
    }
    scope = scope[AccessorProp.Owner]!;
  }
  const tryBranch = findTryWithPlaceholder(scope);
  if (MARKO_DEBUG && !tryBranch && !behind) {
    throw new Error(
      "A patch reached an `<await>` whose in-order content is still streaming. Start patches from an effect, which in-order content holds until it completes (RESUMABILITY.md, Timing).",
    );
  }
  const awaitCounter = tryBranch?.[AccessorProp.AwaitCounter];
  if (awaitCounter?.l?.push(fn) || behind) return;
  const complete = awaitCounter!.c;
  // Clear before a bind walks again. Read the list here so the counter's
  // completion callback keeps no reference to it after the drain.
  const drain = (_?: Scope) =>
    awaitCounter!.l?.forEach((run) => run(), (awaitCounter!.l = undefined));
  awaitCounter!.l = [fn];
  awaitCounter!.c = (_?: never) =>
    complete() || queueAsyncRender(scope, queueEffect, drain);
  // A catch or removal can destroy the try before the stream lands.
  onAbort(tryBranch!, AccessorProp.AwaitCounter, drain);
}
// A bind reference into a body its try still streams walks again `behind` the entries
// waiting there, which apply first; with none (the try rendered its catch), it stays.
installBindRefWait(onStreamLanded);

// A created body's setup ran as its patch applied: `resolveAwait` only inserts it.
const setUp = {};
const applyChild = patchers[PatchKey.Child]!;
patchers[PatchKey.Child] = (scope, link, value) => {
  const accessor = link.slice(AccessorPrefix.BranchScopes.length);
  // A custom tag's child (no branch link) has nothing pending to settle.
  if (
    MARKO_DEBUG
      ? !link.startsWith(AccessorPrefix.BranchScopes)
      : link[0] !== AccessorPrefix.BranchScopes
  ) {
    return applyChild(scope, link, value);
  }
  const awaitBranch = scope[link] as BranchScope | undefined;
  if (!awaitBranch && !scope[accessor]) {
    // An unlinked await still streams its body, which the patch waits for; a value
    // the client deferred runs as it lands, and a rendered catch keeps the try.
    (
      scope[AccessorPrefix.Promise + accessor] as
        | Partial<PatchPending>
        | undefined
    )?.[PatchPendingProp.Resolve]?.();
    const render = renderData;
    const response = render[RenderDataProp.PatchResponse]!;
    const wait = flushWait;
    const settle = wait();
    // A flush applies outside a run's renders, so in that run's effects.
    onStreamLanded(scope, (_?: never) =>
      settle(
        // This response stopped (a later one superseded it): settled as applied.
        !response[PatchResponseProp.Stop] ||
          !scope[link] ||
          applyInFlush(wait, render, (_?: never) => {
            patchers[PatchKey.Child]!(scope, link, value);
          }),
      ),
    );
  } else {
    if (
      !awaitBranch ||
      awaitBranch[AccessorProp.DetachedAwait] ||
      awaitBranch[AccessorProp.PendingRenders]
    ) {
      const next = collectScopes((_?: never) => {
        if (!awaitBranch) {
          const renderer = getContent(
            scope[AccessorPrefix.ConditionalRenderer + accessor],
          )!;
          const branch = (scope[link] = createBranch(
            scope[AccessorProp.Global],
            renderer,
            scope,
            (scope[accessor] as ChildNode).parentNode!,
          ));
          if (scope[AccessorPrefix.TryBranch + accessor])
            branch[AccessorProp.PendingRenders] = [];
          setupBranch(renderer, branch);
          branch[AccessorProp.DetachedAwait] = setUp;
        }
        applyChild(scope, link, value);
      });
      // A later patch can add or remove rows while the promise waits.
      const pending = awaitBranch?.[AccessorProp.PendingScopes];
      if (pending) {
        for (const child of pending) {
          if (child[AccessorProp.Gen]) next.push(child);
        }
      }
      (scope[link] as BranchScope)[AccessorProp.PendingScopes] = next;
    } else {
      applyChild(scope, link, value);
    }
    // A deferred client value may itself adopt the pending server value.
    const promise = scope[AccessorPrefix.Promise + accessor];
    if (typeof promise === "function") promise();
    (
      scope[AccessorPrefix.Promise + accessor] as
        | Partial<PatchPending>
        | undefined
    )?.[PatchPendingProp.Resolve]?.();
  }
};
