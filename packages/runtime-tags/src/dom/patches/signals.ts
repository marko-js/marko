import { assignedWhileRenderingError } from "../../common/errors";
import { decodeAccessor } from "../../common/helpers";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  ClosureSignalProp,
  ClosureSubscriberProp,
  type EncodedAccessor,
  PatchKey,
  ReservedId,
  type Scope,
} from "../../common/types";
import { queueRender, runId } from "../queue";
import { _resumed, _var_resume } from "../resume";
import {
  _closure_get as _base_closure_get,
  _const,
  _for_selector as _base_for_selector,
  _for_closure as _base_for_closure,
  _if_closure as _base_if_closure,
  _let,
  _let_change,
  _or as _base_or,
  _script,
  subscribeToScopeSet,
  type Signal,
  type SignalFn,
} from "../signals";
import {
  pendingPatchesEnabled,
  readChanged,
  patchFills,
  setupPatchers,
} from "./apply";

// A declaration doubles as its fill; `fillFn` (renders minus what the
// flush does itself) is the fill's run when it differs, `0` when nothing is left.
function fill<T extends Signal<any>>(
  key: string,
  signal: T,
  id: EncodedAccessor,
  fillFn: SignalFn | 0 | undefined,
) {
  patchFills[key] =
    fillFn == null
      ? signal
      : _const(
          MARKO_DEBUG
            ? (id as string).slice(0, (id as string).lastIndexOf("/"))
            : id,
          fillFn || undefined,
        );
  return signal;
}

// A dynamic tag's variable a patch writes takes the value through its own
// resume registration, under the same id.
export function _fill_var_resume<T extends Signal<unknown>>(
  id: string,
  signal: T,
): T {
  patchFills[id] = signal;
  return _var_resume(id, signal);
}
// Debug only: set while a created `<await>` body's pending patches apply (`_fill_let`).
export let pendingFills: unknown;
export function setPendingFills(on: unknown) {
  pendingFills = on;
}
export function _fill_let<T>(
  key: string,
  id: EncodedAccessor,
  fn?: SignalFn,
  fillFn?: SignalFn | 0,
) {
  const signal = fill(key, _let<T>(id, fn), id, fillFn);
  if (MARKO_DEBUG) {
    // A pending body's fill is the first value until its scope's render sets it again in that run,
    // as a later fill's parked render does: optimized builds take it too. Others still report.
    const valueAccessor = (id as string).slice(
      0,
      (id as string).lastIndexOf("/"),
    );
    const applyFill = patchFills[key];
    const filled = new WeakMap<Scope, number>();
    patchFills[key] = (scope, value) => {
      if (pendingFills) filled.set(scope, runId);
      applyFill(scope, value);
    };
    return ((scope: Scope, value: T) => {
      if (scope[AccessorProp.Gen] === runId && filled.get(scope) === runId) {
        scope[valueAccessor] = value;
        fn?.(scope);
        return value;
      }
      return signal(scope, value);
    }) as typeof signal;
  }
  return signal;
}
// A fill is the controller's value, never an assignment the handler takes. As its scope first
// renders, its controller sets the handler, and a value a later fill's render brings.
export function _fill_let_change<T>(
  key: string,
  id: EncodedAccessor,
  fn?: SignalFn,
  fillFn?: SignalFn | 0,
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
  return fill(
    key,
    (scope: Scope, value: T, valueChange?: (v: T) => void) => {
      if (scope[AccessorProp.Gen] === runId && valueAccessor in scope) {
        if (MARKO_DEBUG) {
          if (controlled!.has(scope)) {
            throw assignedWhileRenderingError(valueAccessor);
          }
          controlled!.add(scope);
        }
        if (!pendingPatchesEnabled || scope[valueAccessor] === value) {
          return (scope[valueChangeAccessor] = valueChange);
        }
      }
      return signal(scope, value, valueChange);
    },
    id,
    fillFn ?? fn ?? 0,
  );
}
// Registers a `<let>`'s fill only a patch's key reaches, keeping it and its
// value signal.
export {
  _fill_let as _fill_let_resume,
  _fill_let_change as _fill_let_change_resume,
};

// Per registration with filled references, a function's or an effect's: whether a patch
// changed one on its owner (in the response `response` names).
export const filledReferences: Record<
  string,
  (owner: Scope, response?: Parameters<typeof readChanged>[2]) => unknown
> = {};

// Records a registration's filled references (`id read …`) under its id, which it returns.
export function _filled_id(key: string) {
  const sep = key.indexOf(" ");
  const reads = key.slice(sep + 1);
  filledReferences[(key = key.slice(0, sep))] = (owner, response) =>
    readChanged(owner, reads, response);
  return key;
}

// A registration of a function with filled references (`patches/marked-bind`): `id read …`.
export function _bind_resume(key: string, factory: (owner: Scope) => unknown) {
  _resumed[_filled_id(key)] = factory;
}

// An effect with filled references (`patches/effect`), keyed as a function's.
export function _script_patch(key: string, fn: (scope: Scope) => void) {
  return _script(_filled_id(key), fn);
}

// An intersection a flush renders by `setupId`, after whatever members arrive: a created
// scope's setup, or a filled intersection's where its group mixes (`patches/render`).
export function _or(
  id: number,
  fn: SignalFn,
  setupId?: string | number,
  defaultPending?: EncodedAccessor,
  scopeIdAccessor?: EncodedAccessor,
): Signal<never> {
  // The id leads main's optional arguments, so a call without one is main's.
  if (typeof setupId !== "string") {
    return _base_or(id, fn, setupId, defaultPending);
  }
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
  return _base_or(id, fn, defaultPending as number, scopeIdAccessor);
}

// Closure positions an owner's entry runs by id over its subscribed scopes, as main's
// `_closure` composite does; a position whose subscriber shook out is absent.
export const closureSubscribers: Record<
  string,
  ReturnType<typeof _base_closure_get>[]
> = {};
// A subscriber a flush may name registers once, under its resume id: main's resume, its setup
// as `._` (as `_if_closure`'s), its join (`ClosureSubscriberProp.Join`), its walk position.
export function _closure_get(
  valueAccessor: EncodedAccessor,
  fn: SignalFn,
  resumeId?: string | ((scope: Scope) => Scope),
  getOwnerScope?: (scope: Scope) => Scope,
  walkId?: string,
  index?: number,
) {
  // The id leads its owner, so a call without one is main's.
  if (typeof resumeId !== "string") {
    return _base_closure_get(valueAccessor, fn, resumeId);
  }
  const closureSignal = _base_closure_get(
    valueAccessor,
    fn,
    getOwnerScope,
    resumeId,
  );
  const registered = _resumed[resumeId] as CreatedSubscriber;
  registered._ = closureSignal;
  // A created scope holds its flush's values, so its setup envelope's subscriber joins the owner's
  // set without main's resume, which renders what changed since the document's HTML.
  registered[ClosureSubscriberProp.Join] = (scope: Scope) => {
    scope[closureSignal[ClosureSignalProp.SignalIndexAccessor]] =
      closureSignal[ClosureSignalProp.Index];
    subscribeToScopeSet(
      getOwnerScope ? getOwnerScope(scope) : scope[AccessorProp.Owner]!,
      closureSignal[ClosureSignalProp.ScopesAccessor],
      scope,
    );
  };
  setupPatchers[PatchKey.Subscribers] = joinCreated;
  if (walkId) {
    closureSignal[ClosureSignalProp.Index] = index!;
    (closureSubscribers[walkId] ??= [])[index!] = closureSignal;
  }
  return closureSignal;
}

export const joinCreated = (scope: Scope, id: string) =>
  (_resumed[id] as CreatedSubscriber)[ClosureSubscriberProp.Join](scope);
type CreatedSubscriber = {
  _: ReturnType<typeof _base_closure_get>;
  [ClosureSubscriberProp.Join]: (scope: Scope) => void;
};

// An `<if>`/`<for>` closure a created scope sets up, registered under its setup id with
// the signal it runs, so it lives exactly as long.
export function _if_closure(
  ownerConditionalNodeAccessor: EncodedAccessor,
  branch: number,
  fn: SignalFn,
  setupId?: string,
) {
  const signal = _base_if_closure(ownerConditionalNodeAccessor, branch, fn);
  if (setupId) _resumed[setupId] = signal;
  return signal;
}
// A setup id leads main's optional arguments (`_for_closure`'s numeric `id`, as a debug
// accessor is a string too), so a call without one is main's.
export function _for_closure(
  ownerLoopNodeAccessor: EncodedAccessor,
  fn: SignalFn,
  setupId: string | number,
  id?: EncodedAccessor,
  scopeIdAccessor?: EncodedAccessor,
) {
  return typeof setupId === "string"
    ? (_resumed[setupId] = _base_for_closure(
        ownerLoopNodeAccessor,
        fn,
        id as number,
        scopeIdAccessor,
      ))
    : _base_for_closure(ownerLoopNodeAccessor, fn, setupId, id);
}
export function _for_selector(
  ownerLoopNodeAccessor: EncodedAccessor,
  ownerValueAccessor: EncodedAccessor,
  fn: SignalFn,
  setupId?: string | ((scope: Scope) => Scope),
  getValueScope?: (scope: Scope) => Scope,
) {
  return typeof setupId === "string"
    ? (_resumed[setupId] = _base_for_selector(
        ownerLoopNodeAccessor,
        ownerValueAccessor,
        fn,
        getValueScope,
      ))
    : _base_for_selector(
        ownerLoopNodeAccessor,
        ownerValueAccessor,
        fn,
        setupId,
      );
}
