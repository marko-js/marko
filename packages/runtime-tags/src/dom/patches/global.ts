import { decodeAccessor } from "../../common/helpers";
import { toArray } from "../../common/opt";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  BoundFnProp,
  type EncodedAccessor,
  PatchKey,
  RenderDataProp,
  type Scope,
} from "../../common/types";
import { queueAsyncRender, queueRender, runId } from "../queue";
import { _resumed, curRenders } from "../resume";
import { type SignalFn, subscribeToScopeSet } from "../signals";
import {
  assignGlobals,
  patchers,
  renderData,
  trackBoundGlobals,
} from "./apply";
import { filledReferences } from "./signals";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Global]: Record<string, unknown>;
  }
}

// Signals reading `$global`, by id, with the keys each reads (`""`: the whole object;
// a `0` ends each member where one is nested).
const globalSignals: Record<string, [SignalFn, (string | 0)[]]> = {};
// The scopes subscribed to each signal, by its id, from every render on the page.
const globalScopes: Record<string, Set<Scope> | undefined> = {};

// Registers a signal reading `$global` under the keys it reads.
export function _fill_global(
  id: string,
  signal: SignalFn,
  ...keys: (string | 0)[]
): SignalFn {
  // A retained signal brings the patcher that re-runs it.
  patchers[PatchKey.Global] = patchGlobal;
  const resumed = _resumed[id] as SignalFn | undefined;
  // A scope subscribes on resume or by a setup id, after this id's effect runs; one the document resumes
  // (Generation `1`) after a flush renders what it missed instead, which queues that effect.
  _resumed[id] = (scope: Scope) => {
    if (
      curRenders[scope[AccessorProp.Global].renderId as string]?.[
        RenderDataProp.PatchResponse
      ] &&
      scope[AccessorProp.Gen] === 1 &&
      !globalScopes[id]?.has(scope)
    ) {
      queueAsyncRender(scope, signal);
    } else {
      resumed?.(scope);
    }
    subscribeToScopeSet(globalScopes, id, scope);
  };
  return (globalSignals[id] = [
    (scope: Scope) => {
      signal(scope);
      subscribeToScopeSet(globalScopes, id, scope);
    },
    keys,
  ])[0];
}

// A signal a loop's rows read: the loop's owner subscribes once and a changed member
// walks its rows, as a loop closure does, so a row the client creates subscribes to none.
export function _fill_global_for(
  id: string,
  ownerLoopNodeAccessor: EncodedAccessor,
  signal: SignalFn,
  ...keys: (string | 0)[]
): SignalFn {
  const rows =
    AccessorPrefix.BranchScopes +
    (MARKO_DEBUG
      ? ownerLoopNodeAccessor
      : decodeAccessor(ownerLoopNodeAccessor as number));
  _fill_global(
    id,
    (owner: Scope) => {
      for (const row of toArray(owner[rows as keyof Scope] as Scope))
        signal(row);
    },
    ...keys,
  );
  return (scope: Scope) => {
    signal(scope);
    subscribeToScopeSet(globalScopes, id, scope[AccessorProp.Owner]!);
  };
}

// A `$global` signal that also reads other values renders as an intersection of them does: in
// place on a scope created this run, as `_or` does, and otherwise queued by its render id.
export function _global_or(
  id: number,
  signal: SignalFn,
  scopeIdAccessor?: EncodedAccessor,
): SignalFn {
  // A child's scope offset follows its node, so it is never accessor 0.
  if (!MARKO_DEBUG)
    scopeIdAccessor &&= decodeAccessor(scopeIdAccessor as number);
  return (scope) =>
    scope[AccessorProp.Gen] === runId
      ? signal(scope)
      : queueRender(
          scope,
          signal,
          id,
          0,
          scopeIdAccessor && scope[scopeIdAccessor as Accessor],
        );
}

// The id of a registration reading a nested member, each of whose members ends in a `0`: only a
// page running one compares paths.
export function _global_path(id: string) {
  changesMember = membersChanged;
  return id;
}
let changesMember: typeof membersChanged | undefined;

// Functions compare the same members as signals, even in a later flush.
export function _bind_global(
  id: string,
  factory: (owner: Scope) => unknown,
  ...keys: (string | 0)[]
) {
  trackBoundGlobals();
  const reads = filledReferences[id];
  const slot = AccessorPrefix.BoundFn + id;
  _resumed[id] = (owner: Scope) => {
    // Only the first bind reserves an empty slot. Calling through an object
    // can also run this factory while the bound function still needs an update.
    const bound = owner[slot];
    if (bound && !bound[BoundFnProp.Function])
      bound[BoundFnProp.Globals] = renderData[RenderDataProp.Globals]?.[1];
    return factory(owner);
  };
  filledReferences[id] = (owner) => {
    const held = renderData[RenderDataProp.Globals];
    const previous = owner[slot][BoundFnProp.Globals];
    // Even equal members can now belong to a new object the client can edit.
    if (held) owner[slot][BoundFnProp.Globals] = held[1];
    return (
      reads?.(owner) ||
      (held && globalsChanged(keys, previous || held[0], held[1]))
    );
  };
  // An await may defer this signal until a later run of the same response.
  return (owner: Scope) => {
    const bound = owner[slot];
    return bound &&
      bound[BoundFnProp.Response] ===
        curRenders[owner[AccessorProp.Global].renderId as string]?.[
          RenderDataProp.PatchResponse
        ]
      ? bound[BoundFnProp.Function]
      : factory(owner);
  };
}

// Later signals run first within each scope, ahead of the signals they call.
function patchGlobal(
  live: Scope,
  _accessor: string,
  value: Record<string, unknown>,
  order = 0,
) {
  for (const id in globalSignals) {
    order--;
    if (
      globalsChanged(globalSignals[id][1], live[AccessorProp.Global], value)
    ) {
      // Only this render's scopes: another's reads its own `$global`.
      globalScopes[id]?.forEach(
        (scope) =>
          scope[AccessorProp.Gen] &&
          scope[AccessorProp.Global] === live[AccessorProp.Global] &&
          queueRender(scope, globalSignals[id][0], order),
      );
    }
  }
  assignGlobals(live, _accessor, value);
}

function globalsChanged(
  keys: (string | 0)[],
  held: Record<string, unknown>,
  next: Record<string, unknown>,
) {
  return changesMember && keys.includes(0)
    ? changesMember(keys, held, next)
    : keys.some((key) =>
        key
          ? key in next && held[key] !== next[key]
          : Object.keys(next).some((key) => held[key] !== next[key]),
      );
}

// A path registration's members: one changes where its key changed and the value
// at its path differs.
function membersChanged(
  keys: (string | 0)[],
  held: Record<string, unknown>,
  next: Record<string, unknown>,
) {
  let heldValue: unknown = held;
  let nextValue: unknown = next;
  let first: string | undefined;
  for (const key of keys) {
    if (key !== 0) {
      first ??= key;
      heldValue = (heldValue as Record<string, unknown> | undefined)?.[key];
      nextValue = (nextValue as Record<string, unknown> | undefined)?.[key];
    } else if (first! in next && heldValue !== nextValue) {
      return 1;
    } else {
      heldValue = held;
      nextValue = next;
      first = undefined;
    }
  }
}
