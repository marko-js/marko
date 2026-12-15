import {
  actionCalledWhileRenderingError,
  assertActionFn,
} from "../common/errors";
import { decodeAccessor } from "../common/helpers";
import {
  AccessorPrefix,
  ActProp,
  type EncodedAccessor,
  HoldProp,
  ReservedId,
  type Scope,
} from "../common/types";
import { installActAwaits } from "./control-flow";
import { installResetAct } from "./controllable";
import { installDispatchActs } from "./event";
import {
  installEndActs,
  pendingEffects,
  queueAsyncRun,
  rendering,
} from "./queue";
import { _resumed } from "./resume";
import { flush, flushInFrame, schedule, installFlush } from "./schedule";
import { _const, _let, type Signal, type SignalFn } from "./signals";

// An act: its open waits, whether one got an answer, what runs once it ends, and
// whether it shows its pending state.
type Act = {
  [ActProp.Open]: number;
  [ActProp.Answered]: unknown;
  [ActProp.OnEnd]: OnEnd[];
  [ActProp.ShowsPending]?: 1;
};
type OnEnd = (answered: unknown) => void;
// A draft's hold: its latest source, the act holding it, what the draft showed before
// the acts that held it and whether that was a change, and whether one got an answer.
type Hold = {
  [HoldProp.Source]: unknown;
  [HoldProp.Act]: Act | 0;
  [HoldProp.Before]: unknown;
  [HoldProp.BeforeChanged]: unknown;
  [HoldProp.Answered]: unknown;
};
type Call = (...args: unknown[]) => unknown;

// The act running synchronously: a draft assigned now joins it.
let act: Act | undefined;
// An unrelated placeholder can advance runId while this batch waits for a frame.
const runActs: Act[] = [];
let actEffects: unknown[] | undefined;
// Acts whose returned promise is pending: a change no event handler makes meanwhile
// is their function's, after an `await` (`newestAsyncAct`, `markHandled`).
let asyncActs: Act[] = [];
let asyncAct: undefined | ((_?: never) => Act | undefined);
// Acts in a cancelable dispatch until the frame their flush waits for, where those no
// patch claimed end with no answer.
let dispatched: Act[] = [];
// The changes a link click's or submit's handlers make, and the last action they
// started, whose act the changes join (`openDispatchAct`).
let dispatchJoins: ((mine: Act) => unknown)[] | undefined;
let dispatchAction: Act | undefined;
// The run a page's event handlers last queued work for: a pending `async` action's
// continuation renders in a run no handler fed.
let handled: 1 | undefined;
// The live patch's signal and the acts it claimed (`claimActs`).
let claimer: AbortSignal | undefined;
let claimed: Act[] = [];

// An `<action>`'s variable: its callable, whose each call is an act, and whether one is
// open. `pending` is set where the template reads that, so each act shows it pending.
export const _action = /*@__PURE__*/ withActs(
  (
    store: Signal<[Call, boolean]>,
    registerId?: string,
    readFn?: (scope: Scope) => Function,
    pending?: 1,
  ) => {
    const create = (scope: Scope) => {
      let open = 0;
      const call: Call = (...args) => {
        if (MARKO_DEBUG && rendering) throw actionCalledWhileRenderingError();
        const prev = act;
        const mine: Act = (act = {
          [ActProp.Open]: 1,
          [ActProp.Answered]: 0,
          [ActProp.OnEnd]: [(_) => --open || store(scope, [call, false])],
          [ActProp.ShowsPending]: pending,
        });
        open++ || store(scope, [call, true]);
        if (dispatchJoins) dispatchAction = mine;
        renders(mine);
        try {
          // An action with no function (`<action/[busy]/>`) only reports its acts.
          const result = readFn
            ? (MARKO_DEBUG ? assertActionFn(readFn(scope)) : readFn(scope))(
                ...args,
              )
            : undefined;
          if (result instanceof Promise) {
            // An `async` function's act lasts until its promise settles, and what it
            // changes after an `await` meanwhile is the act's.
            mine[ActProp.Open]++;
            asyncAct = newestAsyncAct;
            asyncActs.push(mine);
            const settled = (answered: unknown) => {
              asyncActs.splice(asyncActs.indexOf(mine), 1);
              end(mine, answered);
            };
            // The caller gets its settling once the act has ended with it.
            return result.then(
              (value) => (settled(1), value),
              (error) => {
                settled(0);
                throw error;
              },
            );
          }
          return result;
        } finally {
          act = prev;
          // A cancelable dispatch holds it open until a patch claims it or its frame.
          if (window.event?.cancelable) {
            mine[ActProp.Open]++;
            dispatch(mine);
          }
          end(mine, 0);
        }
      };
      return call;
    };
    if (registerId) _resumed[registerId] = create;
    return (scope: Scope) => store(scope, [create(scope), false]);
  },
);

export { _action as _action_resume };

// A `<draft>`'s variable: it shows its source as a `<const>` does until assigned; an
// act holds what it assigns until it ends, and an assignment outside any keeps.
export function _draft<T>(id: EncodedAccessor, fn?: SignalFn) {
  // A form reset's handlers run in an act that ends answered, so the drafts they reach
  // follow their sources again.
  installResetAct(runReset);
  const valueAccessor = MARKO_DEBUG
    ? (id as string).slice(0, (id as string).lastIndexOf("/"))
    : decodeAccessor(id as number);
  const holdAccessor = MARKO_DEBUG
    ? AccessorPrefix.TagVariableChange + valueAccessor
    : decodeAccessor((id as number) + ReservedId.ChangeHandler);
  const follow = _const<T>(MARKO_DEBUG ? valueAccessor : id, fn);
  const assign = _let<T>(id, fn);
  return (scope: Scope, value: T) => {
    const hold = scope[holdAccessor] as Hold | 0 | undefined;
    if (rendering) {
      if (hold) hold[HoldProp.Source] = value;
      else follow(scope, value);
    } else {
      // An `async` action's change after an `await` is its act's.
      const owner = act || asyncAct?.();
      // An act takes over a hold an act keeps; any other change starts a hold of its
      // own, unlinking the act holding the last.
      const joined: Hold =
        owner && hold && hold[HoldProp.Act]
          ? hold
          : (scope[holdAccessor] = {
              [HoldProp.Source]: hold
                ? hold[HoldProp.Source]
                : scope[valueAccessor],
              [HoldProp.Act]: 0,
              [HoldProp.Before]: scope[valueAccessor],
              [HoldProp.BeforeChanged]: !!hold,
              [HoldProp.Answered]: 0,
            } satisfies Hold);
      const join = (mine: Act) => {
        joined[HoldProp.Act] = mine;
        mine[ActProp.ShowsPending] = 1;
        mine[ActProp.OnEnd].push((answered) => {
          // Any act that held it may answer it; only the last to change it ends it.
          if (
            scope[holdAccessor] === joined &&
            ((joined[HoldProp.Answered] ||= answered),
            joined[HoldProp.Act] === mine)
          ) {
            if (joined[HoldProp.Answered] || !joined[HoldProp.BeforeChanged]) {
              scope[holdAccessor] = 0;
              assign(scope, joined[HoldProp.Source] as T);
            } else {
              assign(scope, joined[HoldProp.Before] as T);
            }
          }
        });
      };
      if (owner) {
        if (joined[HoldProp.Act] !== owner) join(owner);
      } else if (dispatchJoins) {
        // Outside any act until its handlers end, then their act's if still the latest.
        dispatchJoins.push(
          (mine) => scope[holdAccessor] === joined && join(mine),
        );
      }
      assign(scope, value);
    }
    return value;
  };
}

function runReset(changes: (() => void)[]) {
  const prev = act;
  const mine: Act = (act = {
    [ActProp.Open]: 1,
    [ActProp.Answered]: 0,
    [ActProp.OnEnd]: [],
  });
  for (const change of changes) change();
  act = prev;
  end(mine, 1);
}

// A link click's or submit's handlers make their changes in the last action they started,
// else in an act of their own, which the dispatch's `patch()` claims or which ends unanswered.
export function openDispatchAct(ev: Event) {
  markHandled();
  if (
    ev.type === "submit" ||
    (ev.type === "click" && (ev.target as Element).closest?.("a[href]"))
  ) {
    const mine: Act = {
      [ActProp.Open]: 2,
      [ActProp.Answered]: 0,
      [ActProp.OnEnd]: [],
    };
    const joins: ((mine: Act) => unknown)[] = (dispatchJoins = []);
    renders(mine);
    dispatch(mine);
    return (_?: never) => {
      dispatchJoins = undefined;
      for (const join of joins) join(dispatchAction || mine);
      dispatchAction = undefined;
      end(mine, 0);
    };
  }
}

// A patch claims the acts its dispatch's frame has not ended, a replaced patch's too:
// they end with it, answered at its end, unanswered if it stops (`stop`) with none after.
export function claimActs(signal: AbortSignal) {
  const endClaimed = (answered: unknown) => {
    if (claimer === signal) {
      claimer = undefined;
      for (const mine of claimed.splice(0)) end(mine, answered);
    }
  };
  claimed = claimed.concat(dispatched.splice(0));
  claimer = signal;
  return endClaimed;
}

// A flush of the live patch renders its claimed acts' update.
export function renderClaimed() {
  for (const mine of claimed) renders(mine);
}

// Enables acts where `<action>` ships, and a patch build's `<draft>`: an act's update
// and the `<await>`s it starts are its own, and a dispatch with acts renders in the frame.
export function withActs<T>(helper: T) {
  installEndActs(endRunActs);
  installFlush(flushActs);
  installActAwaits(actAwaits);
  installDispatchActs(markHandled);
  return helper;
}

// A flush in a dispatch with acts waits for the frame, after the browser read the
// form or link, where the acts no patch claimed ended first.
function flushActs() {
  // A run no event handler fed renders what a pending `async` action changed.
  if (asyncAct && !handled) {
    for (const mine of asyncActs) renders(mine);
  }
  if (dispatched.length) {
    requestAnimationFrame(flushInFrame);
  } else {
    flush();
  }
}

// An action stays open through its renders and any awaits they start.
function renders(mine: Act) {
  actEffects = pendingEffects;
  if (!runActs.includes(mine)) {
    runActs.push(mine);
    mine[ActProp.Open]++;
    // That run comes, though nothing the act changed scheduled it.
    schedule();
  }
}

function endRunActs() {
  actEffects = handled = undefined;
  for (const mine of runActs) end(mine);
  runActs.length = 0;
}

// A pending value an act's update rendered keeps the act open until it settles,
// and its settling's render is the act's too; whether one shows the act pending.
function actAwaits(promise: PromiseLike<unknown>) {
  if (actEffects === pendingEffects) {
    // A patch's pending value ends with the patch that claims the act.
    if (promise instanceof Promise) {
      for (const mine of runActs) {
        mine[ActProp.Open]++;
        promise.then(
          (_) => (renders(mine), end(mine, 1)),
          (_) => (renders(mine), end(mine, 0)),
        );
      }
    }
    return runActs.some(isShowing);
  }
}

function isShowing(mine: Act) {
  return mine[ActProp.ShowsPending];
}

// An assignment no event handler makes while an `async` action is pending is its function's.
function newestAsyncAct() {
  return window.event ? undefined : asyncActs.at(-1);
}

// The page's handlers of an event run: they feed this run.
function markHandled(_?: unknown): undefined {
  handled = 1;
}

// An act in a cancelable dispatch no patch claims ends with no answer in the next
// frame, before the flush the dispatch moved there renders.
function dispatch(mine: Act) {
  if (dispatched.push(mine) < 2) requestAnimationFrame(endUnclaimed);
}

// Its end's changes render before paint, as an async render's do.
function end(mine: Act, answered?: unknown) {
  mine[ActProp.Answered] ||= answered;
  if (!--mine[ActProp.Open]) {
    queueAsyncRun();
    for (const onEnd of mine[ActProp.OnEnd]) onEnd(mine[ActProp.Answered]);
  }
}

function endUnclaimed() {
  const acts = dispatched;
  dispatched = [];
  for (const mine of acts) end(mine, 0);
}
