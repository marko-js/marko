import {
  _el_read_error,
  _hoist_read_error,
  assertHandlerIsFunction,
} from "../common/errors";
import { decodeAccessor } from "../common/helpers";
import { toArray } from "../common/opt";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  ClosureScopesProp,
  ClosureSignalProp,
  type EncodedAccessor,
  ReservedId,
  type Scope,
  SignalKey,
} from "../common/types";
import { trackCleanup } from "./abort-signal";
import {
  queueAsyncRender,
  queueEffect,
  queueRender,
  rendering,
  runId,
} from "./queue";
import { _resumed } from "./resume";
import { schedule } from "./schedule";

export type SignalFn = (scope: Scope) => void;
export type Signal<T = unknown, U extends Scope = Scope> = (
  scope: U,
  value: T,
) => void;
type KeyedScopes = Map<unknown, BranchScope>;
export type ClosureScopes = Set<Scope> & {
  [ClosureScopesProp.Changed]?: 1;
};

export function _let<T>(id: EncodedAccessor, fn?: SignalFn) {
  const valueAccessor = MARKO_DEBUG
    ? (id as string).slice(0, (id as string).lastIndexOf("/"))
    : decodeAccessor(id as number);

  if (MARKO_DEBUG) {
    id = +(id as string).slice((id as string).lastIndexOf("/") + 1);
  }

  return (scope: Scope, value: T) => {
    if (rendering) {
      if (scope[AccessorProp.Gen] === runId) {
        // Its initial value sets it once, as its scope first renders.
        if (MARKO_DEBUG && valueAccessor in scope) {
          throw new Error(
            `\`${valueAccessor}\` is a [tag variable](https://markojs.com/docs/reference/language#tag-variables) and can only be assigned within a script or event handler, not while rendering.`,
          );
        }
        scope[valueAccessor] = value;
        fn?.(scope);
      }
    } else if (
      (scope[valueAccessor] !== value || !(valueAccessor in scope)) &&
      ((scope[valueAccessor] = value), fn)
    ) {
      // Comparing by reference means reassigning a fresh identity re-renders
      // forever. That cycle is a supported pattern (animation loops), not a bug.
      schedule();
      queueRender(scope, fn, id as number);
    }
    return value;
  };
}

// The `<let>` with a change handler (`:=` / `valueChange=`); statically
// known per tag, so plain lets use the slim `_let` above.
export function _let_change<T>(id: EncodedAccessor, fn?: SignalFn) {
  const valueAccessor = MARKO_DEBUG
    ? (id as string).slice(0, (id as string).lastIndexOf("/"))
    : decodeAccessor(id as number);
  const valueChangeAccessor = MARKO_DEBUG
    ? AccessorPrefix.TagVariableChange + valueAccessor
    : decodeAccessor((id as number) + ReservedId.ChangeHandler);
  const base = _let<T>(id, fn);

  return (scope: Scope, value: T, valueChange?: (v: T) => void) => {
    if (rendering) {
      if (
        (scope[valueChangeAccessor] = valueChange) &&
        (scope[valueAccessor] !== value || !(valueAccessor in scope))
      ) {
        scope[valueAccessor] = value;
        fn?.(scope);
      } else {
        base(scope, value);
      }
    } else if (scope[valueChangeAccessor]) {
      if (MARKO_DEBUG) {
        assertHandlerIsFunction("valueChange", scope[valueChangeAccessor]);
      }
      scope[valueChangeAccessor](value);
    } else {
      base(scope, value);
    }
    return value;
  };
}

export function _const<T>(
  valueAccessor: EncodedAccessor,
  fn?: SignalFn,
): Signal<T> {
  if (!MARKO_DEBUG) valueAccessor = decodeAccessor(valueAccessor as number);
  return ((scope: Scope, value: T | undefined) => {
    if (scope[valueAccessor] !== value || !(valueAccessor in scope)) {
      scope[valueAccessor] = value;
      fn?.(scope);
    }
  }) as Signal<T>;
}

export function _or(
  id: number,
  fn: SignalFn,
  defaultPending: number = 1,
  scopeIdAccessor?: EncodedAccessor,
): Signal<never> {
  // A child's scope offset follows its node, so it is never accessor 0.
  scopeIdAccessor = scopeIdAccessor
    ? MARKO_DEBUG
      ? scopeIdAccessor
      : decodeAccessor(scopeIdAccessor as number)
    : AccessorProp.Id;

  return (scope) => {
    if (scope[AccessorProp.Gen] === runId) {
      // Complemented keys cannot collide with the render slots at `id`.
      if ((~id) in scope) {
        if (!--scope[~id]) {
          fn(scope);
        }
      } else {
        scope[~id] = defaultPending;
      }
    } else {
      queueRender(scope, fn, id, 0, scope[scopeIdAccessor as Accessor]);
    }
  };
}

export function _for_closure(
  ownerLoopNodeAccessor: EncodedAccessor,
  fn: SignalFn,
  id: number,
  scopeIdAccessor?: EncodedAccessor,
): SignalFn {
  if (!MARKO_DEBUG)
    ownerLoopNodeAccessor = decodeAccessor(ownerLoopNodeAccessor as number);
  scopeIdAccessor = scopeIdAccessor
    ? MARKO_DEBUG
      ? scopeIdAccessor
      : decodeAccessor(scopeIdAccessor as number)
    : AccessorProp.Id;
  const scopeAccessor = AccessorPrefix.BranchScopes + ownerLoopNodeAccessor;
  // Reads the rows once the loop settles them, so each is live; one created this
  // update already rendered with current values.
  const render = (ownerScope: Scope) => {
    for (const scope of toArray(ownerScope[scopeAccessor] as BranchScope)) {
      if (scope[AccessorProp.Gen] < runId) {
        fn(scope);
      }
    }
  };
  // Its slot follows the owner's ids, so it runs once the loop settles its rows;
  // an unwritten child offset leaves it keyed by the owner.
  const ownerSignal = (ownerScope: Scope) =>
    queueRender(
      ownerScope,
      render,
      id,
      0,
      ownerScope[scopeIdAccessor as Accessor],
    );
  ownerSignal._ = (scope: Scope) => queueRender(scope, fn, SignalKey.Unkeyed);
  return ownerSignal;
}

export function _for_selector(
  ownerLoopNodeAccessor: EncodedAccessor,
  ownerValueAccessor: EncodedAccessor,
  fn: SignalFn,
  getValueScope?: (scope: Scope) => Scope,
): SignalFn {
  if (!MARKO_DEBUG) {
    ownerLoopNodeAccessor = decodeAccessor(ownerLoopNodeAccessor as number);
    ownerValueAccessor = decodeAccessor(ownerValueAccessor as number);
  }
  const prevKey = MARKO_DEBUG ? Symbol(ownerValueAccessor) : Symbol();
  const mapAccessor = AccessorPrefix.KeyedScopes + ownerLoopNodeAccessor;
  const ownerSignal = (ownerScope: Scope) => {
    const map = keyedScopes(ownerScope, ownerLoopNodeAccessor, mapAccessor);
    if (map) {
      const next = (getValueScope ? getValueScope(ownerScope) : ownerScope)[
        ownerValueAccessor
      ];
      if (prevKey in ownerScope) {
        queueSelection(map, ownerScope[prevKey], next, fn);
      } else {
        // A preset selection can already be visible on any resumed row.
        for (const scope of map.values()) queueLiveBranch(scope, fn);
      }
      ownerScope[prevKey] = next;
    }
  };
  ownerSignal._ = (scope: Scope) => queueRender(scope, fn, SignalKey.Unkeyed);
  return ownerSignal;
}

export function _for_selector_class(
  ownerLoopNodeAccessor: Accessor,
  key: Accessor,
  node: Accessor,
  name: string,
): SignalFn {
  const render = (scope: Scope) =>
    (scope[node] as Element).classList.toggle(
      name,
      scope[AccessorProp.Owner]![key] === scope[AccessorProp.LoopKey],
    );
  // The local let starts empty, so even on resume no previous row needs clearing.
  const prevKey = MARKO_DEBUG ? Symbol(key) : Symbol();
  const mapAccessor = AccessorPrefix.KeyedScopes + ownerLoopNodeAccessor;
  const ownerSignal = (ownerScope: Scope) => {
    const map = keyedScopes(ownerScope, ownerLoopNodeAccessor, mapAccessor);
    if (map) {
      queueSelection(
        map,
        ownerScope[prevKey],
        (ownerScope[prevKey] = ownerScope[key]),
        render,
      );
    }
  };
  // A local let stores writes before rendering, so the key is current at setup.
  ownerSignal._ = (scope: Scope) =>
    scope[AccessorProp.Owner]![key] === scope[AccessorProp.LoopKey] &&
    queueRender(scope, render, SignalKey.Unkeyed);
  return ownerSignal;
}

// Each selector remembers its previous key on the owner. Only the map is
// shared by selectors of the loop and invalidated when its rows change.
function keyedScopes(
  ownerScope: Scope,
  ownerLoopNodeAccessor: EncodedAccessor,
  mapAccessor: Accessor,
) {
  if (ownerScope[AccessorProp.Gen] < runId) {
    const map = (ownerScope[mapAccessor] ||= new Map()) as KeyedScopes;
    if (!map.size) {
      for (const scope of toArray<BranchScope>(
        ownerScope[AccessorPrefix.BranchScopes + ownerLoopNodeAccessor],
      )) {
        // As in loop reconciliation, an omitted key is the row index.
        // Keys are unique, so the map size is the next index.
        map.set(scope[AccessorProp.LoopKey] ?? map.size, scope);
      }
    }
    return map;
  }
}

function queueSelection(
  map: KeyedScopes,
  prev: unknown,
  next: unknown,
  fn: SignalFn,
) {
  if (prev !== next) {
    queueLiveBranch(map.get(prev), fn);
    queueLiveBranch(map.get(next), fn);
  }
}

// Queued, a row the loop removes later in this update never renders; one it
// created in this update already rendered with current values.
function queueLiveBranch(scope: BranchScope | undefined, fn: SignalFn) {
  if ((scope?.[AccessorProp.Gen] as number) < runId) {
    queueRender(scope!, fn, SignalKey.Unkeyed);
  }
}
export function _if_closure(
  ownerConditionalNodeAccessor: EncodedAccessor,
  branch: number,
  fn: SignalFn,
): SignalFn {
  if (!MARKO_DEBUG)
    ownerConditionalNodeAccessor = decodeAccessor(
      ownerConditionalNodeAccessor as number,
    );
  const scopeAccessor =
    AccessorPrefix.BranchScopes + ownerConditionalNodeAccessor;
  const branchAccessor =
    AccessorPrefix.ConditionalRenderer + ownerConditionalNodeAccessor;
  const ownerSignal = (scope: Scope) => {
    const ifScope = scope[scopeAccessor] as Scope | undefined;
    if (
      ifScope &&
      ifScope[AccessorProp.Gen] > 0 &&
      ifScope[AccessorProp.Gen] < runId &&
      (scope[branchAccessor] || 0) === branch
    ) {
      queueRender(ifScope, fn, SignalKey.Unkeyed);
    }
  };
  ownerSignal._ = (scope: Scope) => queueRender(scope, fn, SignalKey.Unkeyed);
  return ownerSignal;
}

export function subscribeToScopeSet(
  owner: Record<Accessor, unknown>,
  accessor: Accessor,
  scope: Scope,
) {
  const subscribers = (owner[accessor] ||= new Set()) as Set<Scope>;
  // Resume adopts the server's set already holding its subscribers, so those
  // register no unsubscribe: bounded, and `_closure` skips destroyed scopes.
  const { size } = subscribers;
  if (subscribers.add(scope).size !== size) trackCleanup(scope, subscribers);
}

export function _closure(...closureSignals: ReturnType<typeof _closure_get>[]) {
  const [firstSignal] = closureSignals;
  const scopeInstances = firstSignal[ClosureSignalProp.ScopesAccessor];
  const signalIndex = firstSignal[ClosureSignalProp.SignalIndexAccessor];
  for (let i = closureSignals.length; i--;) {
    closureSignals[i][ClosureSignalProp.Index] = i;
  }

  return (scope: Scope) => {
    if (scope[scopeInstances]) {
      // A subscriber that resumes after this renders the change it missed.
      (scope[scopeInstances] as ClosureScopes)[ClosureScopesProp.Changed] = 1;
      for (const childScope of scope[scopeInstances] as ClosureScopes) {
        if (
          childScope[AccessorProp.Gen] > 0 &&
          childScope[AccessorProp.Gen] < runId
        ) {
          closureSignals[childScope[signalIndex] || 0](childScope);
        }
      }
    }
  };
}

export function _closure_get(
  valueAccessor: EncodedAccessor,
  fn: SignalFn,
  getOwnerScope?: (scope: Scope) => Scope,
  resumeId?: string,
) {
  if (!MARKO_DEBUG) valueAccessor = decodeAccessor(valueAccessor as number);
  const closureSignal = ((scope: Scope, resumed?: 1) => {
    const ownerScope = getOwnerScope
      ? getOwnerScope(scope)
      : scope[AccessorProp.Owner]!;
    scope[closureSignal[ClosureSignalProp.SignalIndexAccessor]] =
      closureSignal[ClosureSignalProp.Index];
    subscribeToScopeSet(
      ownerScope,
      closureSignal[ClosureSignalProp.ScopesAccessor],
      scope,
    );
    if (!resumed) {
      queueRender(scope, fn, SignalKey.Unkeyed);
    } else if (
      (
        ownerScope[
          closureSignal[ClosureSignalProp.ScopesAccessor]
        ] as ClosureScopes
      )[ClosureScopesProp.Changed]
    ) {
      // The server's HTML is current unless the owner changed since, so only then
      // does it render, in its own run as resumed async content does.
      queueAsyncRender(scope, fn);
    }
  }) as ((scope: Scope, resumed?: 1) => void) & {
    [ClosureSignalProp.ScopesAccessor]: string;
    [ClosureSignalProp.SignalIndexAccessor]: string;
    [ClosureSignalProp.Index]: number;
  };
  // The closure accessor id is the scope instances key itself; the signal
  // index key keeps its letter to avoid colliding with the closing scopes.
  closureSignal[ClosureSignalProp.ScopesAccessor] = MARKO_DEBUG
    ? AccessorPrefix.ClosureScopes + valueAccessor
    : (valueAccessor as string);
  closureSignal[ClosureSignalProp.SignalIndexAccessor] =
    AccessorPrefix.ClosureSignalIndex + valueAccessor;

  // A subscriber that resumes after its owner subscribes, then applies what the
  // client changed since the server render.
  if (resumeId) _resumed[resumeId] = (scope: Scope) => closureSignal(scope, 1);

  return closureSignal;
}

export function _var(
  scope: Scope,
  childAccessor: EncodedAccessor,
  signal: Signal<unknown>,
) {
  const childScope =
    scope[
      MARKO_DEBUG ? childAccessor : decodeAccessor(childAccessor as number)
    ];
  childScope[AccessorProp.TagVariable] = (value: unknown) =>
    signal(scope, value);
  // Bound after the section's tags are set up: a child's setup, or a value an
  // earlier tag variable delivers, can make it return first.
  if (AccessorProp.ReturnValue in childScope) {
    signal(scope, childScope[AccessorProp.ReturnValue]);
  }
}

export const _return = (scope: Scope, value: unknown) =>
  scope[AccessorProp.TagVariable]
    ? scope[AccessorProp.TagVariable](value)
    : (scope[AccessorProp.ReturnValue] = value);

export function _return_change(
  scope: Scope,
  changeHandler?: ((value: unknown) => void) | null | false,
) {
  // Falsy stores `undefined` (not eg `false`) so `?.()` reads stay a no-op.
  scope[AccessorProp.TagVariableChange] = changeHandler || undefined;
}
export const _var_change = MARKO_DEBUG
  ? (scope: Scope, value: unknown, name: string = "This") => {
      if (typeof scope[AccessorProp.TagVariableChange] !== "function") {
        throw new TypeError(`${name} is a readonly tag variable.`);
      }

      scope[AccessorProp.TagVariableChange](value);
    }
  : (scope: Scope, value: unknown) =>
      scope[AccessorProp.TagVariableChange]?.(value);

const tagIdsByGlobal = new WeakMap<Scope[typeof AccessorProp.Global], number>();
// With `accessor`, the minted id memoizes on the scope so a keyed `<id>`'s
// nullish fallback stays stable across recomputes. The slot is deliberately
// not serialized: a resumed scope's first recompute simply mints again.
export function _id(scope: Scope, accessor?: Accessor) {
  let id = accessor && (scope[accessor] as string | undefined);
  if (!id) {
    const $global = scope[AccessorProp.Global];
    const n = tagIdsByGlobal.get($global) || 0;
    tagIdsByGlobal.set($global, n + 1);
    id = "c" + $global.runtimeId + $global.renderId + n.toString(36);
    if (accessor) scope[accessor] = id;
  }
  return id;
}

export function _script(id: string, fn: (scope: Scope) => void) {
  _resumed[id] = fn;
  // A client render queues it as its signal runs; resume runs the server's list,
  // each section's after its body. Neither order is guaranteed, only a final DOM.
  return (scope: Scope) => queueEffect(scope, fn);
}

// Emitted only for a debug build, around a client-reactive `$global` read.
export function _debug_global_read(
  $global: Record<string, unknown>,
  key: string,
) {
  if (!(key in $global)) {
    console.error(
      `\`$global.${key}\` is not serialized to the client, so this read is \`undefined\`. Serialized globals are embedded in the page: add \`${key}\` to \`serializedGlobals\` at the render call only if it holds no secrets; otherwise copy the field the client needs into its own \`$global\` key and serialize that.`,
    );
  }
  return $global[key];
}

export function _debug_el_read<T>(value: T): T {
  if (rendering) {
    _el_read_error();
  }
  return value;
}

// An `<if>` branch: the slot its chain's scope is in, the slot naming which
// branch renders, and its own index.
type HoistStep = EncodedAccessor | [Accessor, Accessor, number];

function* traverse<T>(
  scope: Scope,
  path: HoistStep[],
  args: unknown[],
  i: number = path.length - 1,
): IterableIterator<T> {
  if (MARKO_DEBUG && rendering) {
    _hoist_read_error();
  }
  if (scope) {
    if (Symbol.iterator in scope) {
      for (const childScope of scope.values() as Iterable<Scope>) {
        // Resumed members stay in the set after they are destroyed.
        if (childScope[AccessorProp.Gen] !== 0) {
          yield* traverse(childScope, path, args, i);
        }
      }
    } else {
      const step = path[i];
      const item = Array.isArray(step)
        ? (scope[step[1]] || 0) === step[2] && scope[step[0]]
        : scope[step];
      if (i) {
        yield* traverse(item, path, args, i - 1);
      } else {
        // Reading a hoist means calling it, so the caller's arguments have to
        // reach the value; with none this is the bare unwrap it has always been.
        yield typeof item === "function" ? item(...args) : item;
      }
    }
  }
}

export function _hoist<T>(...path: HoistStep[]) {
  if (!MARKO_DEBUG)
    path = path.map((p) => (typeof p === "number" ? decodeAccessor(p) : p));
  return (scope: Scope) => {
    // Single reads intentionally share the iterable traversal: a dedicated
    // fast path costs more runtime bytes than its latency savings justify.
    const fn: ((...args: unknown[]) => T) & Iterable<T> = (...args) =>
      traverse<T>(scope, path, args).next().value as T;
    fn[Symbol.iterator] = (_?: never) => traverse<T>(scope, path, []);
    return fn;
  };
}

export function _hoist_resume<T>(id: string, ...path: HoistStep[]) {
  return (_resumed[id] = _hoist<T>(...path));
}
