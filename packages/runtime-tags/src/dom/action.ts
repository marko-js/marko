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

type Act = {
  [ActProp.Open]: number;
  [ActProp.Answered]?: unknown;
  [ActProp.OnEnd]: OnEnd[];
  [ActProp.ShowsPending]?: 1;
};
type OnEnd = (answered: unknown) => void;
// A held draft still receives its source. Without an answer it can also
// restore the edit the user had made before the first action.
type Hold = {
  [HoldProp.Source]: unknown;
  [HoldProp.Act]?: Act | 0;
  [HoldProp.Before]: unknown;
  [HoldProp.BeforeChanged]: boolean;
  [HoldProp.Answered]?: unknown;
};
type Call = (...args: unknown[]) => unknown;

// The act running synchronously: a draft assigned now joins it.
let act: Act | undefined;
// An unrelated placeholder can advance runId while this batch waits for a frame.
const runActs: Act[] = [];
let actEffects: unknown[] | undefined;
// Outside a handler, a change after an await belongs to the latest open action.
let asyncActs: Act[] | undefined;
// A patch can claim the actions in its dispatch until the next frame.
const dispatched: Act[] = [];
// A link or submit handler can start an action that outlives the event.
let dispatchAction: Act | undefined;
// A handler's changes take precedence over a pending async action.
let handled: 1 | undefined;
// An array belongs to one patch. Its replacement takes over the same acts.
let claimed: Act[] = [];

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
          [ActProp.OnEnd]: [(_) => --open || store(scope, [call, false])],
          [ActProp.ShowsPending]: pending,
        });
        open++ || store(scope, [call, true]);
        if (dispatchAction) dispatchAction = mine;
        renders(mine);
        try {
          // An action with no function (`<action/[busy]/>`) only reports its acts.
          const result = readFn
            ? (MARKO_DEBUG ? assertActionFn(readFn(scope)) : readFn(scope))(
                ...args,
              )
            : undefined;
          if (result instanceof Promise) {
            // A returned promise extends the action past its synchronous call.
            mine[ActProp.Open]++;
            (asyncActs ||= []).push(mine);
            const settled = (answered: unknown) => {
              asyncActs!.splice(asyncActs!.indexOf(mine), 1);
              end(mine, answered);
            };
            // Release this wait before the caller sees the result.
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
          // A routed event can extend the action through navigation.
          if (window.event?.cancelable) {
            mine[ActProp.Open]++;
            dispatch(mine);
          }
          end(mine);
        }
      };
      return call;
    };
    if (registerId) _resumed[registerId] = create;
    return (scope: Scope) => store(scope, [create(scope), false]);
  },
);

export { _action as _action_resume };

// Rendering supplies the source. Assigning a draft holds the edit until
// its action ends, or until another edit takes over.
export function _draft<T>(id: EncodedAccessor, fn?: SignalFn) {
  // A reset releases only the drafts its handlers change.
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
      // Only a change outside an event can belong to an async continuation.
      const owner = act || (asyncActs && !window.event && asyncActs.at(-1));
      // Actions share the original value for rollback. An independent edit
      // replaces the hold so older actions cannot undo it.
      const joined: Hold =
        owner && hold && hold[HoldProp.Act]
          ? hold
          : (scope[holdAccessor] = {
              [HoldProp.Source]: hold
                ? hold[HoldProp.Source]
                : scope[valueAccessor],
              [HoldProp.Before]: scope[valueAccessor],
              [HoldProp.BeforeChanged]: !!hold,
            });
      if (owner && joined[HoldProp.Act] !== owner) {
        joined[HoldProp.Act] = owner;
        owner[ActProp.ShowsPending] = 1;
        owner[ActProp.OnEnd].push((answered) => {
          // Any answer counts, but only the last writer can release the hold.
          joined[HoldProp.Answered] ||= answered;
          if (
            scope[holdAccessor] === joined &&
            joined[HoldProp.Act] === owner
          ) {
            if (joined[HoldProp.Answered] || !joined[HoldProp.BeforeChanged]) {
              scope[holdAccessor] = 0;
              assign(scope, joined[HoldProp.Source] as T);
            } else {
              joined[HoldProp.Act] = 0;
              assign(scope, joined[HoldProp.Before] as T);
            }
          }
        });
      }
      assign(scope, value);
    }
    return value;
  };
}

function runReset(changes: (() => void)[]) {
  const prev = act;
  const mine: Act = (act = { [ActProp.Open]: 1, [ActProp.OnEnd]: [] });
  try {
    for (const change of changes) change();
  } finally {
    act = prev;
    end(mine, 1);
  }
}

// A link or submit handler can change a draft more than once. All its writes
// share one hold, even when the handler starts an action after its first write.
export function openDispatchAct(ev: Event) {
  markHandled();
  if (
    ev.type === "submit" ||
    (ev.type === "click" && (ev.target as Element).closest?.("a[href]"))
  ) {
    const prev = act;
    const outer = dispatchAction;
    const mine: Act = { [ActProp.Open]: 1, [ActProp.OnEnd]: [] };
    act = dispatchAction = mine;
    return (_?: never) => {
      const last = dispatchAction!;
      act = prev;
      dispatchAction = outer;
      if (last === mine) {
        renders(mine);
        dispatch(mine);
      } else {
        // The last action determines when the handler's own edits settle.
        last[ActProp.ShowsPending] ||= mine[ActProp.ShowsPending];
        last[ActProp.OnEnd].push((answered) => end(mine, answered));
      }
    };
  }
}

// A replacement patch takes over the claims. Stopping the old patch must
// leave them open for its successor.
export function claimActs() {
  if (claimed.length || dispatched.length) {
    const acts = (claimed = claimed.concat(dispatched));
    dispatched.length = 0;
    return (answered: unknown) => {
      if (claimed === acts) {
        for (const mine of acts) end(mine, answered);
      }
      acts.length = 0;
    };
  }
}

// Each flush renders the updates of the actions its patch claimed.
export function renderClaimed() {
  claimed.forEach(renders);
}

// Drafts on patch pages also need action tracking for links and forms.
export function withActs<T>(helper: T) {
  installEndActs(endRunActs);
  installFlush(flushActs);
  installActAwaits(actAwaits);
  installDispatchActs(markHandled);
  return helper;
}

// Let the browser read the form or link before rendering its changes.
function flushActs() {
  // A render outside an event can continue an async action.
  if (!handled) asyncActs?.forEach(renders);
  if (dispatched.length) requestAnimationFrame(flushInFrame);
  else flush();
}

// An action stays open through its renders and any awaits they start.
function renders(mine: Act) {
  actEffects = pendingEffects;
  if (!runActs.includes(mine)) {
    runActs.push(mine);
    mine[ActProp.Open]++;
    // Even an action with no writes needs a render to finish.
    schedule();
  }
}

function endRunActs() {
  actEffects = handled = undefined;
  for (const mine of runActs) end(mine);
  runActs.length = 0;
}

// An await extends the action through the render of its result. Keep
// visible content if the user can already see that the action is pending.
function actAwaits(promise: PromiseLike<unknown>) {
  if (actEffects === pendingEffects) {
    // A patch's pending value ends with the patch that claims the act.
    if (promise instanceof Promise) {
      for (const mine of runActs) {
        mine[ActProp.Open]++;
        promise.then(
          (_) => (renders(mine), end(mine, 1)),
          (_) => (renders(mine), end(mine)),
        );
      }
    }
    return runActs.some(isShowing);
  }
}

function isShowing(mine: Act) {
  return mine[ActProp.ShowsPending];
}

// Attribute this render to a handler.
function markHandled(_?: unknown): undefined {
  handled = 1;
}

// Give the router until the next frame to claim this action.
function dispatch(mine: Act) {
  if (dispatched.push(mine) < 2) requestAnimationFrame(endUnclaimed);
}

// Release the drafts before paint once the last wait finishes.
function end(mine: Act, answered?: unknown) {
  mine[ActProp.Answered] ||= answered;
  if (!--mine[ActProp.Open]) {
    queueAsyncRun();
    for (const onEnd of mine[ActProp.OnEnd]) onEnd(mine[ActProp.Answered]);
  }
}

function endUnclaimed() {
  for (const mine of dispatched) end(mine);
  dispatched.length = 0;
}
