import { decodeAccessor } from "../../common/helpers";
import { toArray } from "../../common/opt";
import {
  AccessorPrefix,
  AccessorProp,
  type EncodedAccessor,
  PatchKey,
  RenderDataProp,
  type Scope,
} from "../../common/types";
import { queueAsyncRender, queueEffect, queueRender } from "../queue";
import { _resumed, type PatchResponse } from "../resume";
import { type SignalFn, subscribeToScopeSet } from "../signals";
import { patchers, renderData } from "./apply";
import { _filled_id, filledReferences } from "./signals";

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

// Registers a signal reading `$global` under the keys it reads. One that also reads other values
// has its render id ahead of its keys, which `patches/global-or` reads.
export function _fill_global(
  id: string,
  signal: SignalFn,
  ...keys: GlobalKeys
): SignalFn {
  // A retained signal brings the patcher that re-runs it.
  patchers[PatchKey.Global] = patchGlobal;
  const resumed = _resumed[id] as SignalFn | undefined;
  keyed && (signal = keyed(signal, keys));
  // A scope subscribes on resume or by a setup id, after this id's effect runs; one the document resumes
  // (Generation `1`) after a flush renders what it missed instead, which queues that effect.
  _resumed[id] = (scope: Scope) => {
    if (
      renderData &&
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
    keys as (string | 0)[],
  ])[0];
}

// A signal a loop's rows read: the loop's owner subscribes once and a changed member
// walks its rows, as a loop closure does, so a row the client creates subscribes to none.
export function _fill_global_for(
  id: string,
  ownerLoopNodeAccessor: EncodedAccessor,
  signal: SignalFn,
  ...keys: GlobalKeys
): SignalFn {
  const rows =
    AccessorPrefix.BranchScopes +
    (MARKO_DEBUG
      ? ownerLoopNodeAccessor
      : decodeAccessor(ownerLoopNodeAccessor as number));
  keyed && (signal = keyed(signal, keys));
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

// Like `_script`, but a change to a `$global` member it reads re-runs it on every
// scope it ran on.
export function _fill_global_script(
  id: string,
  fn: (scope: Scope) => void,
  ...keys: GlobalKeys
) {
  _resumed[id] = fn;
  // `_resumed[id]` as it is once registered: `patchEffects` dedupes by it.
  return _fill_global(
    id,
    (scope) => queueEffect(scope, _resumed[id] as (scope: Scope) => void),
    ...keys,
  );
}

// Registrations with a nested member, each member ending in `0`: only a page
// with one checks paths, and only on such registrations.
export function _fill_global_path(
  id: string,
  signal: SignalFn,
  ...keys: GlobalKeys
): SignalFn {
  changesMember = membersChanged;
  return _fill_global(id, signal, ...keys, 0);
}
export function _fill_global_path_for(
  id: string,
  ownerLoopNodeAccessor: EncodedAccessor,
  signal: SignalFn,
  ...keys: GlobalKeys
): SignalFn {
  changesMember = membersChanged;
  return _fill_global_for(id, ownerLoopNodeAccessor, signal, ...keys, 0);
}
export function _fill_global_path_script(
  id: string,
  fn: (scope: Scope) => void,
  ...keys: GlobalKeys
) {
  changesMember = membersChanged;
  return _fill_global_script(id, fn, ...keys, 0);
}
let changesMember: typeof membersChanged | undefined;

// The scripts above for one with filled references too (`patches/effect`), keyed as
// `_script_patch`'s.
export function _fill_global_script_patch(
  key: string,
  fn: (scope: Scope) => void,
  ...keys: GlobalKeys
) {
  return _fill_global_script(_filled_id(key), fn, ...keys);
}
export function _fill_global_path_script_patch(
  key: string,
  fn: (scope: Scope) => void,
  ...keys: GlobalKeys
) {
  return _fill_global_path_script(_filled_id(key), fn, ...keys);
}

// A patch can bind a function again in a later flush of the same response.
let changedKeys: WeakMap<PatchResponse, string[]> | undefined;
// A bound function compares its global keys alongside the values its owner holds.
export function _bind_global(
  key: string,
  factory: (owner: Scope) => unknown,
  ...keys: string[]
) {
  patchers[PatchKey.Global] = patchGlobal;
  changedKeys ||= new WeakMap();
  const id = key.includes(" ") ? _filled_id(key) : key;
  _resumed[id] = factory;
  const reads = filledReferences[id];
  filledReferences[id] = (
    owner,
    response = renderData[RenderDataProp.PatchResponse],
  ) =>
    reads?.(owner, response) ||
    changedKeys!.get(response!)?.some((key) => keys.includes(key));
}

let boundPaths:
  | ((changed: string[], held: unknown, next: unknown) => void)[]
  | undefined;
export function _bind_global_path(
  key: string,
  factory: (owner: Scope) => unknown,
  ...keys: (string | 0)[]
) {
  patchers[PatchKey.Global] = patchGlobal;
  const id = key.includes(" ") ? _filled_id(key) : key;
  _resumed[id] = factory;
  const reads = filledReferences[id];
  const refreshed = new WeakSet<PatchResponse>();
  keys.push(0);
  (boundPaths ||= []).push((changed, held, next) => {
    if (membersChanged(keys, changed, held, next)) {
      refreshed.add(renderData[RenderDataProp.PatchResponse]!);
    }
  });
  filledReferences[id] = (
    owner,
    response = renderData[RenderDataProp.PatchResponse],
  ) => reads?.(owner, response) || refreshed.has(response!);
}

// Each signal reading a member the patch changes re-runs once per live scope, then
// the globals land; a later (calling) signal sorts first within a scope (`order`).
function patchGlobal(
  live: Scope,
  _accessor: string,
  value: Record<string, unknown>,
  order = 0,
) {
  const changed: string[] = [];
  for (const key in value) {
    if (live[AccessorProp.Global][key] !== value[key]) {
      changed.push(key);
    }
  }
  // A whole-object read (`""`) re-runs on any change.
  if (changed.length) changed.push("");
  changedKeys?.set(renderData[RenderDataProp.PatchResponse]!, changed);
  for (const id in globalSignals) {
    order--;
    if (
      changesMember && globalSignals[id][1].includes(0)
        ? changesMember(
            globalSignals[id][1],
            changed,
            live[AccessorProp.Global],
            value,
          )
        : globalSignals[id][1].some((key) => changed.includes(key as string))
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
  if (boundPaths)
    for (const compare of boundPaths)
      compare(changed, live[AccessorProp.Global], value);
  Object.assign(live[AccessorProp.Global], value);
}

// A path registration's members: one changes where its key changed and the value
// at its path differs.
function membersChanged(
  keys: (string | 0)[],
  changed: string[],
  held: unknown,
  next: unknown,
) {
  let heldValue = held;
  let nextValue = next;
  let first: string | undefined;
  for (const key of keys) {
    if (key !== 0) {
      first ??= key;
      heldValue = (heldValue as Record<string, unknown> | undefined)?.[key];
      nextValue = (nextValue as Record<string, unknown> | undefined)?.[key];
    } else if (changed.includes(first!) && heldValue !== nextValue) {
      return 1;
    } else {
      heldValue = held;
      nextValue = next;
      first = undefined;
    }
  }
}

// Keys a signal whose render id heads its keys: installed by `patches/global-or`, so only a page
// that keys one links it.
let keyed: ((signal: SignalFn, keys: GlobalKeys) => SignalFn) | undefined;
export function installKeyed(key: NonNullable<typeof keyed>) {
  keyed = key;
}
// The keys a signal reads (`""`: the whole object; `0` ends a nested member), behind a render id
// (`[id, scope offset]` where a child returns one of the values) where it also reads other values.
export type GlobalKeys = (RenderId | string | 0)[];
type RenderId = number | [number, EncodedAccessor];
