import { encodeAccessor } from "../../common/helpers";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  PatchKey,
  PatchPendingProp,
  PatchResponseProp,
  RenderDataProp,
  RendererProp,
  type Scope,
} from "../../common/types";
import { _await_promise, findTryWithPlaceholder } from "../control-flow";
import { queueAsyncRender, queueEffect, runId } from "../queue";
import "./child.feat";
// A row's await settling after its loop's flush, in any template below the
// loop, re-links the row at its index.
import "./loop-item.feat";
import { createBranch, setupBranch } from "../renderer";
import { collectScopes, syncGen } from "../scope";
import {
  applyInFlush,
  trackWaitingReads,
  flushWait,
  holdReset,
  installBindRefWait,
  patchers,
  renderData,
  setupPatchers,
  withCreating,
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
const patchPending = {
  then: (resolve: () => void): PatchPending => ({
    [PatchPendingProp.Resolve]: resolve,
  }),
};

trackWaitingReads();
setupPatchers[PatchKey.Pending] = patchers[PatchKey.Pending] = (
  scope,
  accessor,
) => {
  // A second navigation can supersede the first before this body sees its writes.
  const body = scope[AccessorPrefix.BranchScopes + accessor] as
    | BranchScope
    | undefined;
  if (body) {
    renderData[RenderDataProp.PatchResponse]!.s = runId;
    if (body[AccessorProp.SettledBy] !== 0)
      body[AccessorProp.WaitingSince] = runId;
    body[AccessorProp.SettledBy] = 0;
  }
  // This await now updates from the server: its value supersedes a client one.
  const pend = (_?: never) =>
    _await_promise(MARKO_DEBUG ? accessor : encodeAccessor(accessor))(
      scope,
      patchPending,
    );
  // The walk has not reached this await: the document keeps its pending UI until
  // the body lands, as a deferred value would, unless a settle or a catch drops it.
  if (!body && !scope[accessor]) {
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

// A created scope's setup builds each of its `<await>`s' bodies (`key=id`), before
// its renders run any promise.
installSetupEntry(PatchKey.AwaitBody, createAwaitBranch);

// Mirrors `_await_content`: the body stays detached until its value settles.
export function createAwaitBranch(
  scope: Scope,
  accessor: Accessor,
  [id]: string[],
) {
  const link = AccessorPrefix.BranchScopes + accessor;
  const renderer = getContent(id)!;
  const pendingScopes = collectScopes(
    (_?: never) =>
      ((
        (scope[link] = createBranch(
          scope[AccessorProp.Global],
          renderer,
          scope,
          (scope[accessor] as ChildNode).parentNode!,
        )) as BranchScope
      )[AccessorProp.DetachedAwait] = renderer),
  );
  (scope[link] as BranchScope)[AccessorProp.PendingScopes] = pendingScopes;
}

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
  awaitCounter!.l = [fn];
  awaitCounter!.c = (_?: never) =>
    complete() ||
    queueAsyncRender(scope, queueEffect, (_: Scope) =>
      // Clear before a bind walks again. Read the list here so the counter's
      // completion callback keeps no reference to it after the drain.
      awaitCounter!.l!.forEach((run) => run(), (awaitCounter!.l = undefined)),
    );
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
    applyChild(scope, link, value);
  } else if (!scope[link]) {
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
          applyInFlush(wait, render, (_?: never) =>
            patchers[PatchKey.Child]!(scope, link, value),
          ),
      ),
    );
  } else {
    // A created await body sets up before its patch applies, which may start
    // nested boundaries, and inserts as its value settles (`resolveAwait`).
    const awaitBranch = scope[link] as BranchScope;
    if (awaitBranch[AccessorProp.SettledBy] === 0) {
      awaitBranch[AccessorProp.SettledBy] =
        renderData[RenderDataProp.PatchResponse];
    }
    const renderer = awaitBranch[AccessorProp.DetachedAwait];
    const apply = (_?: never) => {
      applyChild(scope, link, value);
      (
        scope[AccessorPrefix.Promise + accessor] as
          | Partial<PatchPending>
          | undefined
      )?.[PatchPendingProp.Resolve]?.();
    };
    if (renderer) {
      // Kept for `resolveAwait`: the client's value gives the body's `<let>`s
      // their initial value, as main's does.
      awaitBranch[AccessorProp.PendingScopes]?.forEach(syncGen);
      setupBranch(renderer, awaitBranch);
      awaitBranch[AccessorProp.DetachedAwait] = setUp;
      // A shell content's walk created the body's scopes with no setup.
      if ((renderer as { [RendererProp.Shell]?: 1 })[RendererProp.Shell]) {
        withCreating(apply);
      } else {
        apply();
      }
    } else {
      apply();
    }
  }
};
