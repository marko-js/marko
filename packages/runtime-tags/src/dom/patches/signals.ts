import { assignedWhileRenderingError } from "../../common/errors";
import { decodeAccessor } from "../../common/helpers";
import { JOIN_REGISTER_PREFIX } from "../../common/meta";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  ClosureSignalProp,
  type EncodedAccessor,
  ReservedId,
  type Scope,
  SignalKey,
} from "../../common/types";
import { queueEffect, queueRender, runId } from "../queue";
import { _resumed, _var_resume } from "../resume";
import {
  _closure_get,
  _const,
  _let_change,
  _or,
  subscribeToScopeSet,
  type Signal,
  type SignalFn,
} from "../signals";
import { readChanged, patchFills } from "./apply";

// Registers a signal as the fill a patch's key reaches.
export function _fill<T extends Signal<any>>(key: string, signal: T): T {
  return (patchFills[key] = signal);
}

// A fill is the controller's value, never an assignment the handler takes. A scope its flush
// created holds the fill's value as it first renders, so its controller sets only the handler.
export function _fill_let_change<T>(
  key: string,
  id: EncodedAccessor,
  fn?: SignalFn,
) {
  const signal = _let_change<T>(id, fn);
  const valueAccessor = MARKO_DEBUG
    ? (id as string).slice(0, (id as string).lastIndexOf("/"))
    : decodeAccessor(id as number);
  const valueChangeAccessor = MARKO_DEBUG
    ? AccessorPrefix.TagVariableChange + valueAccessor
    : decodeAccessor((id as number) + ReservedId.ChangeHandler);
  // The scopes whose controller took the fill's value, as debug builds tell a write while
  // rendering from it: a second set in that render is one.
  const controlled = MARKO_DEBUG ? new WeakSet<Scope>() : undefined;
  patchFills[key] = _const(MARKO_DEBUG ? valueAccessor : id, fn);
  return (scope: Scope, value: T, valueChange?: (v: T) => void) => {
    if (scope[AccessorProp.Gen] === runId && valueAccessor in scope) {
      if (MARKO_DEBUG) {
        if (controlled!.has(scope)) {
          throw assignedWhileRenderingError(valueAccessor);
        }
        controlled!.add(scope);
      }
      return (scope[valueChangeAccessor] = valueChange);
    }
    return signal(scope, value, valueChange);
  };
}

// Whether a function or effect has a changed reference on this owner.
export const filledReferences: Record<string, (owner: Scope) => unknown> = {};

// The id of a function (`patches/marked-bind`) or effect (`patches/effect`) with filled
// references, recorded under it: `id read …`.
export function _filled_id(key: string) {
  const [id, ...reads] = key.split(" ");
  filledReferences[id] = (owner) => readChanged(owner, reads, id);
  return id;
}

// A `_script` a patch or a `$global` member re-runs. Mark this run when the signal queues it: a
// patch checking its reads in the same run can then skip it.
export function _script_patch(id: string, fn: (scope: Scope) => void) {
  _resumed[id] = fn;
  const slot = AccessorPrefix.PatchRead + id;
  return (scope: Scope) =>
    scope[slot] !== (scope[slot] = runId) &&
    queueEffect(scope, _resumed[id] as (scope: Scope) => void);
}

// An intersection a flush renders by `setupId`, after whatever members arrive: a created
// scope's setup, or a filled intersection's where its group mixes (`patches/render`).
export function _or_setup(
  setupId: string,
  id: number,
  fn: SignalFn,
  defaultPending?: number,
  scopeIdAccessor?: EncodedAccessor,
): Signal<never> {
  // A child's scope offset follows its node, so it is never accessor 0.
  const scopeIdKey = (
    scopeIdAccessor
      ? MARKO_DEBUG
        ? scopeIdAccessor
        : decodeAccessor(scopeIdAccessor as number)
      : AccessorProp.Id
  ) as Accessor;
  // Queued in the same order as the intersection's own renders.
  _resumed[setupId] = (scope: Scope) =>
    queueRender(scope, fn, id, 0, scope[scopeIdKey]);
  return _or(id, fn, defaultPending, scopeIdAccessor);
}

// Closure positions an owner's entry runs by id over its subscribed scopes, as main's
// `_closure` composite does; a position whose subscriber shook out is absent.
export const closureSubscribers: Record<
  string,
  ReturnType<typeof _closure_get>[]
> = {};
// A subscriber a flush may name registers main's resume under its resume id, its setup as that
// one's `._` (as `_if_closure`'s), and its join under `JOIN_REGISTER_PREFIX` and the id.
export function _closure_get_setup(
  resumeId: string,
  valueAccessor: EncodedAccessor,
  fn: SignalFn,
  getOwnerScope?: (scope: Scope) => Scope,
  walkId?: string,
  index?: number,
) {
  const closureSignal = _closure_get(
    valueAccessor,
    fn,
    getOwnerScope,
    resumeId,
  );
  // Main's resume renders what changed since the document's HTML. A created scope has no such
  // change: its first value comes from `render`, its flush or another render.
  const join = (_resumed[JOIN_REGISTER_PREFIX + resumeId] = (
    scope: Scope,
    render?: SignalFn,
  ) => {
    scope[closureSignal[ClosureSignalProp.SignalIndexAccessor]] =
      closureSignal[ClosureSignalProp.Index];
    subscribeToScopeSet(
      getOwnerScope ? getOwnerScope(scope) : scope[AccessorProp.Owner]!,
      closureSignal[ClosureSignalProp.ScopesAccessor],
      scope,
    );
    render?.(scope);
  });
  // Subscribe when the closure first renders. While an await holds that
  // render, changes from the owner would queue it again.
  (_resumed[resumeId] as { _: SignalFn })._ = (scope) =>
    queueRender(scope, join, SignalKey.Unkeyed, fn);
  if (walkId) {
    closureSignal[ClosureSignalProp.Index] = index!;
    (closureSubscribers[walkId] ??= [])[index!] = closureSignal;
  }
  return closureSignal;
}
