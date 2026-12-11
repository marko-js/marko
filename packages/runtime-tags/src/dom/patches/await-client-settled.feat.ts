import {
  AccessorPrefix,
  AccessorProp,
  type AwaitCounter,
  type BranchScope,
  PatchKey,
  PatchPendingProp,
  PatchResponseProp,
  RenderDataProp,
  type Scope,
  SignalKey,
} from "../../common/types";
import { onAbort } from "../abort-signal";
import { findTryWithPlaceholder, startAwait } from "../control-flow";
import { queueAsyncRender, queueLateRender, queueRender } from "../queue";
import { _resumed, type PatchResponse } from "../resume";
import {
  enablePendingPatches,
  patchers,
  type PatchValues,
  renderData,
  setupPatchers,
} from "./apply";
import { createAwaitBranch } from "./await.feat";
import { installSetupEntry } from "./setup-entry";
import { setPendingFills } from "./signals";

declare module "../../common/types" {
  interface BranchScope {
    // A created body whose value the client settles, until that value sets it up: the
    // response its patches came from, and the patches.
    [AccessorProp.PendingPatches]:
      | [PatchResponse, PatchValues[typeof PatchKey.Child][]]
      | undefined;
  }
}

// Module evaluation is the enablement: the compiler links it where a patch may create the
// scope of an `<await>` the client settles.
enablePendingPatches();

// A created scope's setup names each of its `<await>`s' bodies (`key=id`), created from that
// shell as its entry lands: a value the client settles first waits for it, as for a streamed body.
installSetupEntry(PatchKey.AwaitBody, (scope, accessor, ids) => {
  // A body only its value renders (`1`) needs no entry: it is created now, as it would be
  // without this feature.
  if (ids[1]) {
    createAwaitBranch(scope, accessor, ids);
  } else {
    scope[AccessorPrefix.AwaitShell + accessor] = ids;
    queueRender(
      scope,
      countAwaitBody,
      SignalKey.Unkeyed,
      AccessorPrefix.AwaitCount + accessor,
    );
  }
});

// Until its body lands, the `<await>` counts on the `@placeholder` its scope's setup built,
// once the run renders; a body that landed counts none.
function countAwaitBody(scope: Scope, count: string) {
  const tryBranch = findTryWithPlaceholder(scope);
  if (tryBranch && scope[count] === undefined) {
    const awaitCounter = (scope[count] = startAwait(scope, tryBranch)!);
    // Destroyed before its body lands, it releases its count.
    onAbort(
      scope,
      count,
      (_?: never) =>
        scope[count] && queueAsyncRender(tryBranch, releaseAwait, awaitCounter),
    );
  }
}

// Completes the count by the `c` it has as it runs: a waiting patch may have wrapped it.
function releaseAwait(_: Scope, awaitCounter: AwaitCounter) {
  awaitCounter.c();
}

// The body lands, detached as `_await_content` makes one, and a value the client deferred
// until then runs.
function landBody(scope: Scope, accessor: string) {
  const shell = AccessorPrefix.AwaitShell + accessor;
  const count = AccessorPrefix.AwaitCount + accessor;
  if (scope[shell]) {
    createAwaitBranch(scope, accessor, scope[shell] as string[]);
    // A value still pending parks the body's renders, as `awaitPromise` does a body's.
    if (scope[AccessorPrefix.TryBranch + accessor]) {
      (scope[AccessorPrefix.BranchScopes + accessor] as BranchScope)[
        AccessorProp.PendingRenders
      ] = [];
    }
    scope[shell] = 0;
    // Released late, as main's count completes, so an `<await>` the body starts in this
    // run counts first.
    if (scope[count]) {
      queueLateRender(
        findTryWithPlaceholder(scope)!,
        releaseAwait,
        scope[count] as AwaitCounter,
      );
    }
    scope[count] = 0;
    if (typeof scope[AccessorPrefix.Promise + accessor] === "function") {
      (scope[AccessorPrefix.Promise + accessor] as () => void)();
    }
  }
}

// A value the patch fills sets its body up as it is created, before its entry lands.
const pending = setupPatchers[PatchKey.Pending]!;
setupPatchers[PatchKey.Pending] = patchers[PatchKey.Pending] = (
  scope,
  accessor,
  value,
) => {
  landBody(scope, accessor);
  pending(scope, accessor, value);
};

// Whether the pending patches applying are not their page's latest response's: a body they
// create then joins its owners as a resumed scope does, rendering what changed since.
let stale: unknown;
const applyChild = patchers[PatchKey.Child]!;
patchers[PatchKey.Child] = (scope, link, value) => {
  const accessor = link.slice(AccessorPrefix.BranchScopes.length);
  // A custom tag's child (no branch link) has no body to land.
  if (
    MARKO_DEBUG
      ? link.startsWith(AccessorPrefix.BranchScopes)
      : link[0] === AccessorPrefix.BranchScopes
  ) {
    landBody(scope, accessor);
  }
  const awaitBranch = scope[link] as BranchScope | undefined;
  if (
    awaitBranch?.[AccessorProp.DetachedAwait] &&
    !(
      scope[AccessorPrefix.Promise + accessor] as
        | { [PatchPendingProp.Resolve]?: unknown }
        | undefined
    )?.[PatchPendingProp.Resolve]
  ) {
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
  } else {
    applyChild(scope, link, value);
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
  if (MARKO_DEBUG) setPendingFills(1);
  try {
    for (const patch of patches) patchers[PatchKey.Child]!(scope, link, patch);
  } catch (error) {
    // A stopped response has no `done`.
    response[PatchResponseProp.Done]?.(0);
    if (MARKO_DEBUG) console.error(error);
  } finally {
    renderData[RenderDataProp.PatchResponse] = latest;
    stale = 0;
    if (MARKO_DEBUG) setPendingFills(0);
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
