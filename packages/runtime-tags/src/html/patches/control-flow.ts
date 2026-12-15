import { hasKeys, isPromise } from "../../common/helpers";
import {
  type Accessor,
  AccessorPrefix,
  type EncodedAccessor,
  type Falsy,
  IdHop,
  UpdatesFrom,
  PatchKey,
} from "../../common/types";
import {
  type LoopIterate,
  _await as _base_await,
  _if as _base_if,
  _show_end as _base_show_end,
  _try as _base_try,
  checkLoopKeys,
  forBranches,
  iterateForIn,
  iterateForOf,
  iterateForTo,
  iterateForUntil,
  tryBoundary,
} from "../control-flow";
import type { ServerRenderer } from "../template";
import {
  type GroupMask,
  _peek_scope_id,
  _scope_id,
  $chunk,
  getState,
  NOOP,
  withBranchId,
} from "../writer";
import {
  type PatchPageState,
  PatchRenderState,
  _client_guard,
  getIds,
  getUpdatesFrom,
  inCreatable,
  pairedBranch,
  openScopePatch,
  linkBranch,
  peekScopePatch,
  ensureFills,
  patchTreeNode,
  ensurePatchSetup,
  ensureScopePatch,
  popIdHop,
  pushIdHop,
  shipShell,
  withPairedBranchId,
  withUnpatched,
  writePatchEntry,
} from "./writer";

// Main's helpers as a patch build runs them: a patch response writes its
// entries instead, and a patch page tracks the structure no patch fills.

// A `<show>`'s display: the client moves the body's range in or out, and a
// created scope finds the range by the entry's key and encoded `start` marker.
export function _show_end(
  scopeId: number,
  accessor: Accessor,
  display: unknown,
  markerGuard?: number,
  branchExprGuard?: number,
  parentEndTag?: string | 0,
  singleNode?: 1 | 0,
  patched?: 1,
  mask?: GroupMask,
  group?: number,
  start?: EncodedAccessor,
) {
  _base_show_end(
    scopeId,
    accessor,
    display,
    markerGuard,
    branchExprGuard,
    parentEndTag,
    singleNode,
  );
  if (patched) {
    const fills = ensureFills(scopeId, mask, group);
    if (fills) {
      const shown = display ? 1 : 0;
      fills[PatchKey.Show + accessor] =
        start === undefined ? shown : [shown, start];
    }
  }
}

export function _if(
  cb: () => void | number,
  scopeId: number,
  accessor: Accessor,
  branchGuard?: number,
  markerGuard?: number,
  branchExprGuard?: number,
  parentEndTag?: string | 0,
  singleNode?: 1,
  shellIds?: string[],
  mask?: GroupMask,
  group?: number,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    // A chain with no shells is the resumed page's (unpatched).
    if (shellIds) {
      writeBranch(state, scopeId, accessor, cb, shellIds, mask, group);
    }
    return;
  }
  // A shell-less branch, or one whose expression derives from a group updating
  // from the client, is the resumed page's to render: no patch fills its reads.
  const render =
    !shellIds || _client_guard(mask, group) ? () => withUnpatched(cb) : cb;
  _base_if(
    render,
    scopeId,
    accessor,
    branchGuard,
    markerGuard,
    branchExprGuard,
    parentEndTag,
    singleNode,
  );
}

// Ships the branch index, patch, and (once per response) the shell
// so the client can create on divergence without bundling content.
export function writeBranch(
  state: PatchRenderState,
  scopeId: number,
  accessor: string,
  cb: () => number | undefined | void,
  shellIds: string[],
  mask?: GroupMask,
  group?: number,
) {
  const updatesFrom = getUpdatesFrom(mask, group);
  // A branch whose expression derives from a group updating from the client
  // re-renders on the resumed page: the patch skips it.
  if (updatesFrom & UpdatesFrom.Client) return;
  // One whose expression derives from nothing request-derived, outside
  // structure a flush creates, pairs its branch: the entry ships only what its body fills.
  const paired = !updatesFrom && !inCreatable();
  const branchId = _peek_scope_id();
  linkBranch(state, scopeId, accessor, branchId);
  const opened = openScopePatch(state, branchId);
  const { boundary } = $chunk;
  const pending = boundary.count;
  const branchIndex = (paired ? withPairedBranchId : withBranchId)(
    branchId,
    cb,
  );
  const shellId =
    branchIndex === undefined || paired
      ? undefined
      : shipShell(state, shellIds[branchIndex]);
  // A patch its render left async work on stays, empty or not: that work writes it later.
  const writes = boundary.count > pending || hasKeys(opened);
  if (paired && !writes) {
    if (branchIndex === undefined) _scope_id();
    return;
  }
  // Shape-typed entry, densest form first: a bare number is the
  // branch index + 1 (`0` hides), and empty/zero members drop.
  const branchPatch = branchIndex === undefined || !writes ? undefined : opened;
  writePatchEntry(
    state,
    scopeId,
    PatchKey.Branch + accessor,
    branchIndex === undefined
      ? 0
      : branchIndex
        ? branchPatch || shellId
          ? patchTreeNode(
              state,
              shellId
                ? [branchIndex, branchPatch || 0, shellId]
                : [branchIndex, branchPatch],
            )
          : branchIndex + 1
        : branchPatch
          ? patchTreeNode(
              state,
              shellId ? [branchPatch, shellId] : [branchPatch],
            )
          : shellId || 1,
  );
  if (branchIndex === undefined) {
    // Nothing rendered took the peeked id: consume it so no later scope
    // finds this branch's patch or link.
    _scope_id();
  }
}

// Main's loops with no client rows: each row enters its index (a name for
// `forIn`), which an `<id>` names.
export function forOf(
  list: Parameters<typeof iterateForOf>[0],
  cb: Parameters<typeof iterateForOf>[1],
) {
  withRowHops(cb, iterateForOf(list, cb, 0))(0);
}

export function forIn(
  obj: Parameters<typeof iterateForIn>[0],
  cb: Parameters<typeof iterateForIn>[1],
) {
  withRowHops(cb, iterateForIn(obj, cb, 0))(0);
}

export function forTo(
  to: number,
  from: Falsy | number,
  step: Falsy | number,
  cb: Parameters<typeof iterateForTo>[3],
) {
  withRowHops(cb, iterateForTo(to, from, step, cb, 0))(0);
}

export function forUntil(
  until: number,
  from: Falsy | number,
  step: Falsy | number,
  cb: Parameters<typeof iterateForUntil>[3],
) {
  withRowHops(cb, iterateForUntil(until, from, step, cb, 0))(0);
}

export function _for_of(
  list: Falsy | Iterable<unknown>,
  cb: (item: unknown, index: number) => void,
  by: Falsy | ((item: unknown, index: number) => string | number),
  scopeId: number,
  accessor: Accessor,
  branchGuard?: number,
  markerGuard?: number,
  branchExprGuard?: number,
  parentEndTag?: string | 0,
  singleNode?: 1,
  shellId?: string | 0,
  mask?: GroupMask,
  group?: number,
) {
  patchLoop(
    by,
    cb,
    iterateForOf(list, cb, by),
    scopeId,
    accessor,
    branchGuard,
    markerGuard,
    branchExprGuard,
    parentEndTag,
    singleNode,
    shellId,
    mask,
    group,
  );
}

export function _for_in(
  obj: Falsy | {},
  cb: (key: string, value: unknown) => void,
  by: Falsy | ((key: string, v: unknown) => string | number),
  scopeId: number,
  accessor: Accessor,
  branchGuard?: number,
  markerGuard?: number,
  branchExprGuard?: number,
  parentEndTag?: string | 0,
  singleNode?: 1,
  shellId?: string | 0,
  mask?: GroupMask,
  group?: number,
) {
  patchLoop(
    by,
    cb,
    iterateForIn(obj, cb, by),
    scopeId,
    accessor,
    branchGuard,
    markerGuard,
    branchExprGuard,
    parentEndTag,
    singleNode,
    shellId,
    mask,
    group,
  );
}

export function _for_to(
  to: number,
  from: number | Falsy,
  step: number | Falsy,
  cb: (index: number) => void,
  by: Falsy | ((v: number) => string | number),
  scopeId: number,
  accessor: Accessor,
  branchGuard?: number,
  markerGuard?: number,
  branchExprGuard?: number,
  parentEndTag?: string | 0,
  singleNode?: 1,
  shellId?: string | 0,
  mask?: GroupMask,
  group?: number,
) {
  patchLoop(
    by,
    cb,
    iterateForTo(to, from, step, cb, by),
    scopeId,
    accessor,
    branchGuard,
    markerGuard,
    branchExprGuard,
    parentEndTag,
    singleNode,
    shellId,
    mask,
    group,
  );
}

export function _for_until(
  to: number,
  from: number | Falsy,
  step: number | Falsy,
  cb: (index: number) => void,
  by: Falsy | ((v: number) => string | number),
  scopeId: number,
  accessor: Accessor,
  branchGuard?: number,
  markerGuard?: number,
  branchExprGuard?: number,
  parentEndTag?: string | 0,
  singleNode?: 1,
  shellId?: string | 0,
  mask?: GroupMask,
  group?: number,
) {
  patchLoop(
    by,
    cb,
    iterateForUntil(to, from, step, cb, by),
    scopeId,
    accessor,
    branchGuard,
    markerGuard,
    branchExprGuard,
    parentEndTag,
    singleNode,
    shellId,
    mask,
    group,
  );
}

function patchLoop<A, B>(
  by: unknown,
  cb: (a: A, b: B) => void,
  iterate: LoopIterate<A, B>,
  scopeId: number,
  accessor: Accessor,
  branchGuard: undefined | number,
  markerGuard: undefined | number,
  branchExprGuard: undefined | number,
  parentEndTag: string | undefined | 0,
  singleNode: undefined | 1,
  shellId: undefined | string | 0,
  mask: GroupMask,
  group: undefined | number,
) {
  const state = getState();
  if (state instanceof PatchRenderState) {
    // A loop with no shell slot is the resumed page's (unpatched).
    if (shellId !== undefined) {
      writeLoop(
        state,
        by,
        cb,
        iterate,
        scopeId,
        accessor,
        shellId,
        mask,
        group,
      );
    }
    return;
  }
  const rows = withRowHops(cb, iterate);
  forBranches(
    by,
    cb,
    !shellId || _client_guard(mask, group)
      ? (each) => withUnpatched(rows, each)
      : rows,
    scopeId,
    accessor,
    branchGuard,
    markerGuard,
    branchExprGuard,
    parentEndTag,
    singleNode,
  );
}

// Ships ordered item patches and keys: existing keys pair, new keys
// create from the shell, absent keys destroy.
export function writeLoop<A, B>(
  state: PatchRenderState,
  by: unknown,
  cb: (a: A, b: B) => void,
  iterate: LoopIterate<A, B>,
  scopeId: number,
  accessor: string,
  shellId: string | 0,
  mask?: GroupMask,
  group?: number,
) {
  // A list updating from the client is the client's alone: a patch renders none of its
  // rows, whose holes reach the client through what their closures read.
  const updatesFrom = getUpdatesFrom(mask, group);
  if (updatesFrom & UpdatesFrom.Client) return 1;
  // A paired list pairs its rows: its entry ships only what the rows themselves fill.
  const rowsPaired = !updatesFrom && !inCreatable();
  const patches: object[] = [];
  const keys: (string | number)[] = [];
  let indexKeys = true;
  const row = rowsPaired ? pairedBranch(cb) : cb;
  const { boundary } = $chunk;
  const pending = boundary.count;
  if (MARKO_DEBUG && by) iterate = checkLoopKeys(cb, iterate);
  const each = (itemKey: string | number, sameAsIndex: boolean, a: A, b: B) => {
    indexKeys &&= sameAsIndex;
    // An item is found at the index it rendered at by its response's applied entries;
    // a stopped response's walk may land elsewhere, but nothing holds what it finds.
    const branchId = _peek_scope_id();
    state.patchLinks[branchId] = {
      parent: scopeId,
      hop: [accessor, keys.length],
    };
    keys.push(itemKey);
    // Opened here so an item settling after this flush re-links by its hop.
    patches.push(openScopePatch(state, branchId));
    pushIdHop(IdHop.Row, itemKey);
    withBranchId(branchId, row, a, b);
    popIdHop();
  };
  iterate(each);
  // Paired rows nothing writes, now or by async work they left.
  if (rowsPaired && !(boundary.count > pending || patches.some(hasKeys))) {
    return 1;
  }
  // Paired rows are never created, so they need no shell.
  const sentShellId =
    patches.length && !rowsPaired ? shipShell(state, shellId) : undefined;
  // Interleaved `[key, patch, …, shellId?]`: keys drop when every key
  // is its index, and the shell rides as a trailing string.
  const entry: unknown[] = patchTreeNode(state, []);
  for (let i = 0; i < patches.length; i++) {
    if (!indexKeys) entry.push(keys[i]);
    entry.push(patches[i]);
  }
  if (sentShellId) entry.push(sentShellId);
  writePatchEntry(state, scopeId, PatchKey.Loop + accessor, entry);
  return 1 as const;
}

// A patch writes the pending entry of an await whose promise it fills (a setup
// entry if no patch changes the promise), and its body pairs once it settles.
export function _await<T>(
  scopeId: number,
  accessor: Accessor,
  promise: Promise<T> | T,
  content: (value: T) => void,
  markerGuard?: number,
  clientSettles?: 1,
  alwaysPairs?: 1,
  mayBeClientBranch?: 1,
  mask?: GroupMask,
  group?: number,
) {
  const state = getState();
  if (!(state instanceof PatchRenderState)) {
    return _base_await(scopeId, accessor, promise, content, markerGuard);
  }
  const creatable = inCreatable();
  const updates = getUpdatesFrom(mask, group);
  // The client settles its own state, as it does a group with its bit: the server awaits its
  // copy as a document does, for the body's own writes, and writes no pending entry.
  if (clientSettles || updates & UpdatesFrom.Client) {
    _base_await(
      scopeId,
      accessor,
      isPromise(promise)
        ? (promise.then(undefined, (err) => {
            // Only a `<try>` the page caught takes it (`PatchKey.Catch` 0): a page showing
            // the body or awaiting its own promise has nothing of the copy's to render.
            // Uncaught on the server, the patch fails and the router loads the document.
            // Its own reason, which a `<try>` tells from another rejection of the value.
            const reason = new Error(
              MARKO_DEBUG
                ? "The server's copy of a promise the client settles rejected: only a `<try>` the page caught takes it, and otherwise the page loads as a document."
                : "",
              { cause: err },
            );
            (state.settledRejections ||= new Set()).add(reason);
            throw reason;
          }) as Promise<T>)
        : promise,
      (value: T) => {
        linkBranch(state, scopeId, accessor, _peek_scope_id());
        (creatable ? content : pairedBranch<T, void>(content))(value);
      },
    );
    return;
  }
  // Outside structure a flush creates, a promise no patch changes is the live page's:
  // it rejects into its `<try>`, as the document's did.
  if (!(updates || creatable)) {
    return _base_await(
      scopeId,
      accessor,
      promise,
      pairedBranch<T, void>((value) => {
        linkBranch(state, scopeId, accessor, _peek_scope_id());
        content(value);
      }),
    );
  }
  // Every scope has the body: a live one rendered it, a created one's shell built it
  // (`key=id`). One always pairing outside creatable structure renders paired.
  const elide = alwaysPairs && !creatable;
  // Setup applies only to a scope the flush creates: in a paired body the value
  // never changes, and only the body's own entries apply.
  (updates
    ? ensureScopePatch(state, scopeId)
    : ensurePatchSetup(state, scopeId)
  )[PatchKey.Pending + accessor] = 1;
  // Until it settles, its body may keep content made before it for the
  // client (`_client_branch_if`); a settled value renders the body now.
  if (mayBeClientBranch && isPromise(promise)) {
    state.pendingAwaitScopeId = scopeId;
  }
  const settle = (value: T) => {
    // The Child entry settles the pending UI the entry above opens: forced so
    // a body with no writes of its own still attaches it.
    const branchId = _peek_scope_id();
    linkBranch(state, scopeId, accessor, branchId);
    ensureScopePatch(state, branchId);
    content(value);
  };
  _base_await(
    scopeId,
    accessor,
    promise,
    elide ? pairedBranch<T, void>(settle) : settle,
  );
}

// A successful response can replace a catch with its body.
export function _try(
  scopeId: number,
  accessor: Accessor,
  content: () => void,
  placeholderContent?: ServerRenderer,
  catchContent?: ServerRenderer,
  placeholderId?: string,
  catchId?: string,
  bodyId?: string,
  registered?: 1,
) {
  const state = getState() as PatchPageState;
  // A throw skips the pops of the calls it leaves.
  const depth = getIds().depth;
  if (!(state instanceof PatchRenderState)) {
    return _base_try(
      scopeId,
      accessor,
      content,
      placeholderContent,
      catchContent &&
        ((err) => {
          getIds().depth = depth;
          if (!registered) state.recordShell(bodyId!, false);
          withUnpatched(catchContent, err);
        }),
      placeholderId,
      catchId,
    );
  }
  const branchId = _peek_scope_id();
  linkBranch(state, scopeId, accessor, branchId, catchContent && 1);
  if (catchContent) {
    // A POST or newly created parent needs the body even without a request
    // for its shell. A paired GET can usually update the existing body.
    const recover =
      registered || state.post || inCreatable() || state.shells?.has(bodyId!);
    const key = PatchKey.Child + AccessorPrefix.BranchScopes + accessor;
    const body = openScopePatch(state, branchId);
    const { boundary } = $chunk;
    const pending = boundary.count;
    let caught = false;
    let returned = false;
    tryBoundary(
      recover
        ? () => withBranchId(branchId, content)
        : () => withPairedBranchId(branchId, content),
      catchContent,
      branchId,
      NOOP,
      (err) => {
        getIds().depth = depth;
        caught = true;
        if (!registered) state.recordShell(bodyId!, false);
        // A throw before the first flush cancels its pending body.
        if (returned && peekScopePatch(state, branchId) === body) {
          writePatchEntry(state, scopeId, key, 0);
        }
        writePatchEntry(
          state,
          scopeId,
          PatchKey.Catch + accessor,
          state.settledRejections?.has(err)
            ? 0
            : writeCatch(state, scopeId, accessor, catchContent, err, catchId!),
        );
      },
      // A caught page waits for success before requesting the document.
      recover
        ? undefined
        : () =>
            writePatchEntry(
              state,
              scopeId,
              key,
              patchTreeNode(state, [ensureScopePatch(state, branchId)]),
            ),
    );
    returned = true;
    if (!caught) {
      const entry = patchTreeNode<unknown[]>(state, [body]);
      if (recover) {
        shipShell(state, bodyId);
        const ids = patchTreeNode(state, [bodyId!, catchId!]);
        if (placeholderId) ids.push(placeholderId);
        entry.push(ids);
      } else if (boundary.count > pending) {
        entry.push(1);
      }
      writePatchEntry(state, scopeId, key, entry);
    }
  } else {
    // Its body's own boundary passes a throw on to the enclosing `<try>`.
    tryBoundary(
      inCreatable() ? content : () => withPairedBranchId(branchId, content),
      catchContent,
      branchId,
      NOOP,
    );
  }
}

// The `@catch` renders as a branch the flush creates in the body's place, from its
// shell and holes; no later patch pairs it, so what reads a fill subscribes.
function writeCatch(
  state: PatchRenderState,
  scopeId: number,
  accessor: Accessor,
  catchContent: ServerRenderer,
  err: unknown,
  catchId: string,
) {
  const catchBranchId = _peek_scope_id();
  shipShell(state, catchId);
  linkBranch(state, scopeId, accessor, catchBranchId);
  const patch = openScopePatch(state, catchBranchId);
  withBranchId(catchBranchId, withUnpatched, catchContent, err);
  return patchTreeNode(state, [patch, catchId]);
}

// Each row enters its key, with no closure per loop: a loop renders its rows
// at once, and a row restores what a loop nested in it replaced.
function withRowHops<A, B>(
  cb: (a: A, b: B) => void,
  iterate: LoopIterate<A, B>,
): LoopIterate<A, B> {
  rowIterate = iterate as LoopIterate<unknown, unknown>;
  rowCb = cb as (a: unknown, b: unknown) => void;
  return iterateRowHops as LoopIterate<A, B>;
}

let rowIterate: LoopIterate<unknown, unknown>;
let rowCb: (a: unknown, b: unknown) => void;
let rowEach: Parameters<LoopIterate<unknown, unknown>>[0];
function iterateRowHops(each: Parameters<LoopIterate<unknown, unknown>>[0]) {
  rowEach = each;
  rowIterate(renderRowHop);
}

function renderRowHop(
  itemKey: string | number,
  sameAsIndex: boolean,
  a: unknown,
  b: unknown,
) {
  const each = rowEach;
  const cb = rowCb;
  pushIdHop(IdHop.Row, itemKey);
  if (each) each(itemKey, sameAsIndex, a, b);
  else cb(a, b);
  popIdHop();
  rowEach = each;
  rowCb = cb;
}
