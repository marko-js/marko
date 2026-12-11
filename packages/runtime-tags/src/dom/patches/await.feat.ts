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
  type Scope,
  SignalKey,
} from "../../common/types";
import { _await_promise, findTryWithPlaceholder } from "../control-flow";
import { queueAsyncRender, queueEffect, queueRender } from "../queue";
import "./child.feat";
// A row's await settling after its loop's flush, in any template below the
// loop, re-links the row at its index.
import "./loop-item.feat";
import { createBranch, setupBranch } from "../renderer";
import { _resumed, type PatchResponse } from "../resume";
import { collectScopes, syncGen } from "../scope";
import {
  applyInFlush,
  flushWait,
  holdReset,
  installBindRefWait,
  patchers,
  type PatchValues,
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
declare module "../../common/types" {
  interface BranchScope {
    // A created body whose value the client settles, until that value sets it up: the
    // response its patches came from, and the patches.
    [AccessorProp.PendingPatches]:
      | [PatchResponse, PatchValues[typeof PatchKey.Child][]]
      | undefined;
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

setupPatchers[PatchKey.Pending] = patchers[PatchKey.Pending] = (
  scope,
  accessor,
) => {
  // This await now updates from the server: its value supersedes a client one.
  const pend = (_?: never) =>
    _await_promise(MARKO_DEBUG ? accessor : encodeAccessor(accessor))(
      scope,
      patchPending,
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

// A created scope's setup builds each of its `<await>`s' bodies (`key=id`), before
// its renders run any promise.
installSetupEntry(PatchKey.AwaitBody, createAwaitBranch);

// Mirrors `_await_content`: the body stays detached until its value settles.
function createAwaitBranch(scope: Scope, accessor: Accessor, [id]: string[]) {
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
// Whether the pending patches applying are not their page's latest response's: a body they
// create then joins its owners as a resumed scope does, rendering what changed since.
let stale: unknown;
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
    const awaitBranch = scope[link] as BranchScope;
    const renderer = awaitBranch[AccessorProp.DetachedAwait];
    const pending = scope[AccessorPrefix.Promise + accessor] as
      | Partial<PatchPending>
      | undefined;
    if (!renderer) {
      applyChild(scope, link, value);
      pending?.[PatchPendingProp.Resolve]?.();
    } else if (pending?.[PatchPendingProp.Resolve]) {
      // The patch settles the value: the body sets up now, and inserts as it settles.
      awaitBranch[AccessorProp.PendingScopes]?.forEach(syncGen);
      setupBranch(renderer, awaitBranch);
      awaitBranch[AccessorProp.DetachedAwait] = setUp;
      applyChild(scope, link, value);
      pending[PatchPendingProp.Resolve]();
    } else {
      // The client settles the value: `resolveAwait` sets the body up in that value's run, and
      // its patches apply after, as a render main parks while the value pends.
      const response = renderData[RenderDataProp.PatchResponse]!;
      const patches = awaitBranch[AccessorProp.PendingPatches];
      // Its subscribers join now, so a later fill's render reaches it, parked behind these.
      joinSubscribers(awaitBranch, (value as Scope)[PatchKey.Setup]);
      if (patches?.[0] === response) {
        patches[1].push(value);
      } else {
        // A later response's patches replace an earlier one's.
        if (!patches) {
          queueRender(awaitBranch, applyPendingPatches, SignalKey.SetupThrow, [
            scope,
            link,
          ]);
        }
        awaitBranch[AccessorProp.PendingPatches] = [response, [value]];
      }
    }
  }
};

// Applies a body's pending patches as the response that sent them, once its value set it up. One
// failing fails that response.
function applyPendingPatches(
  body: BranchScope,
  [scope, link]: [Scope, string],
) {
  const [response, patches] = body[AccessorProp.PendingPatches]!;
  const latest = renderData[RenderDataProp.PatchResponse];
  body[AccessorProp.PendingPatches] = undefined;
  renderData[RenderDataProp.PatchResponse] = response;
  stale = response !== latest;
  try {
    for (const patch of patches) patchers[PatchKey.Child]!(scope, link, patch);
  } catch (error) {
    // A stopped response has no `done`.
    response[PatchResponseProp.Done]?.(0);
    if (MARKO_DEBUG) console.error(error);
  } finally {
    renderData[RenderDataProp.PatchResponse] = latest;
    stale = 0;
  }
}

// A body's subscribers join its owners' sets as its patches wait: as a created scope's (`Join`)
// where those are the latest response's, else as a resumed scope's (`_resumed`).
function joinSubscribers(body: BranchScope, setup: Scope | undefined) {
  for (const key in setup) {
    if (
      MARKO_DEBUG
        ? key.startsWith(PatchKey.Subscribers)
        : key[0] === PatchKey.Subscribers
    ) {
      const id = key.slice(PatchKey.Subscribers.length);
      if (stale) (_resumed[id] as (scope: Scope) => void)(body);
      else setupPatchers[PatchKey.Subscribers]!(body, id, "");
    }
  }
}
