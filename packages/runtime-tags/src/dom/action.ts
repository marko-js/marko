import { decodeAccessor } from "../common/helpers";
import {
  AccessorPrefix,
  type EncodedAccessor,
  ReservedId,
  type Scope,
} from "../common/types";
import { installActAwaits } from "./control-flow";
import { installFormReset } from "./controllable";
import { installDispatchActs } from "./event";
import { navigates } from "./navigates";
import { pendingEffects, queueRender, rendering, run, runId } from "./queue";
import { _resumed } from "./resume";
import { schedule, wrapFlush } from "./schedule";
import { _const, _let, type Signal, type SignalFn } from "./signals";

// An act: its open waits, whether one got an answer, the leaves of what it holds,
// whether it shows its pending state, and its event until classified.
type Act = {
  n: number;
  a: unknown;
  l: Leave[];
  p?: 1;
  e?: Event;
};
type Leave = (answered: unknown) => void;
// A draft's hold: its latest source, the act holding it, what the draft showed before
// the acts that held it and whether that was a change, and whether one got an answer.
type Hold = { s: unknown; t: Act | 0; b: unknown; o: unknown; a: unknown };
type Action = ((...args: unknown[]) => unknown) & { pending: boolean };

// The act running synchronously: a draft assigned now joins it.
let act: Act | undefined;
// The acts whose update renders in the run `runId` named (`renders`), and that id.
let runActs: Act[] = [];
let runActsId: number | undefined;
// Acts whose returned promise is pending: a change no event handler makes meanwhile
// is their function's, after an `await` (`newestAsyncAct`, `handledRun`).
let asyncActs: Act[] = [];
let asyncAct: undefined | ((_?: never) => Act | undefined);
// Installed by the tags that can show an act pending (`installRenders`): an act's
// update's render, which matters only where an act can be shown.
let track: undefined | ((mine: Act) => void);
let afterRun: undefined | ((_?: never) => void);
// An act ended as its update's run finished: what its end changed renders before paint.
let renderEnded: undefined | 0 | 1;
// Acts in a cancelable dispatch, classified in the frame their flush waits for.
let dispatched: Act[] = [];
// Acts whose dispatch navigates this document: a back/forward cache restore ends them.
let held: Act[] | undefined;
// The changes a link click's or submit's handlers make, and the last action they
// started, whose act the changes join (a router's `routeActs`, `openDispatchAct`).
let dispatchJoins: ((mine: Act) => unknown)[] | undefined;
let dispatchAction: Act | undefined;
// Set once a router installs `openDispatchAct`, which marks the handled run itself.
let routed: undefined | 1;
// The run a page's event handlers last queued work for: a pending `async` action's
// continuation renders in a run no handler fed.
let handledRun: number | undefined;
// The live patch's signal and the acts it claimed (`claimActs`).
let claimer: AbortSignal | undefined;
let claimed: Act[] = [];
let flushWrapped: undefined | 1;
// Set by `<action>`, whose act a native navigation holds: a dispatch act alone
// (a patch build's `<draft>`) is the navigation's to claim, or nothing's.
let navigating: undefined | typeof navigates;

// An `<action>`'s variable: each call is an act. `pending` is the `.pending` signal,
// or `1` where the variable escapes and so gets a new callable on each change.
export function _action(
  store: Signal<Action>,
  id: EncodedAccessor,
  readFn?: (scope: Scope) => Function,
  pending?: 1 | ((_?: never) => Signal<boolean>),
  registerId?: string,
) {
  const create = (scope: Scope, open = { n: 0 }) => {
    const flip = (_?: unknown) => {
      if (pending === 1) {
        store(scope, create(scope, open));
      } else {
        call.pending = !!open.n;
        if (pending) {
          schedule();
          queueRender(
            scope,
            pending(),
            MARKO_DEBUG
              ? +(id as string).slice((id as string).lastIndexOf("/") + 1)
              : (id as number),
            call.pending,
          );
        }
      }
    };
    const call = ((...args: unknown[]) => {
      const prev = act;
      const ev = window.event;
      const mine: Act = (act = {
        n: 1,
        a: 0,
        l: [(_) => --open.n || flip()],
      });
      open.n++ || flip();
      if (dispatchJoins) dispatchAction = mine;
      // A `.pending` the template renders shows it; one passed on may not.
      if (pending !== 1 && pending) mine.p = 1;
      renders(mine);
      try {
        // An action with no function (`<action/busy/>`) only reports its acts.
        const result = readFn ? readFn(scope)(...args) : undefined;
        if (result instanceof Promise) {
          // An `async` function's act lasts until its promise settles, and what it
          // changes after an `await` meanwhile is the act's.
          mine.n++;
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
        // A cancelable dispatch holds it open until it is classified.
        if (ev?.cancelable) {
          mine.n++;
          mine.e = ev;
          dispatch(mine);
        }
        end(mine, 0);
      }
    }) as Action;
    call.pending = !!open.n;
    return call;
  };
  wrapFlushForActs();
  installRenders();
  routed || installDispatchActs(markHandled);
  asyncAct = newestAsyncAct;
  navigating = navigates;
  if (registerId) _resumed[registerId] = create;
  return (scope: Scope) => store(scope, create(scope));
}

export { _action as _action_resume };

// A `<draft>`'s variable: it shows its source as a `<const>` does until assigned; an
// act holds what it assigns until it ends, and an assignment outside any keeps.
export function _draft<T>(id: EncodedAccessor, fn?: SignalFn) {
  const valueAccessor = MARKO_DEBUG
    ? (id as string).slice(0, (id as string).lastIndexOf("/"))
    : decodeAccessor(id as number);
  const holdAccessor = MARKO_DEBUG
    ? AccessorPrefix.TagVariableChange + valueAccessor
    : decodeAccessor((id as number) + ReservedId.ChangeHandler);
  const follow = _const<T>(MARKO_DEBUG ? valueAccessor : id, fn);
  const assign = _let<T>(id, fn);
  installFormReset(runReset);
  return (scope: Scope, value: T) => {
    const hold = scope[holdAccessor] as Hold | 0 | undefined;
    if (rendering) {
      if (hold) hold.s = value;
      else follow(scope, value);
    } else {
      const shown = scope[valueAccessor];
      // An `async` action's change after an `await` is its act's.
      const owner = act || asyncAct?.();
      // An act takes over a hold an act keeps; any other change starts a hold of its
      // own, unlinking the act holding the last.
      const joined: Hold =
        owner && hold && hold.t
          ? hold
          : (scope[holdAccessor] = {
              s: hold ? hold.s : shown,
              t: 0,
              b: shown,
              o: !!hold,
              a: 0,
            } satisfies Hold);
      const join = (mine: Act) => {
        joined.t = mine;
        mine.p = 1;
        mine.l.push((answered) => {
          // Any act that held it may answer it; only the last to change it ends it.
          if (
            scope[holdAccessor] === joined &&
            ((joined.a ||= answered), joined.t === mine)
          ) {
            if (joined.a || !joined.o) {
              scope[holdAccessor] = 0;
              assign(scope, joined.s as T);
            } else {
              assign(scope, joined.b as T);
            }
          }
        });
      };
      if (owner) {
        join(owner);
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

// A reset hands each field's default to its handler in an act that ends answered,
// so the drafts it reaches follow their sources again.
function runReset(changes: (() => void)[]) {
  const prev = act;
  const mine: Act = (act = { n: 1, a: 0, l: [] });
  for (const change of changes) change();
  act = prev;
  end(mine, 1);
}

// A link click's or submit's handlers make their changes in the last action they
// started, else in an act of their own, which the navigation that follows claims;
// with none (a handler prevented it), it ends with no answer (a router's `routeActs`).
export function openDispatchAct(ev: Event) {
  markHandled();
  if (
    ev.type === "submit" ||
    (ev.type === "click" && (ev.target as Element).closest?.("a[href]"))
  ) {
    const mine: Act = { n: 2, a: 0, l: [], e: ev };
    const joins: ((mine: Act) => unknown)[] = (dispatchJoins = []);
    dispatchAction = undefined;
    track?.(mine);
    dispatch(mine);
    return (_?: never) => {
      dispatchJoins = undefined;
      for (const join of joins) join(dispatchAction || mine);
      end(mine, 0);
    };
  }
}

// A patch claims the acts no classification has ended, a replaced patch's too: they
// end with it, answered at its end, unanswered if it stops with none after it.
export function claimActs(signal: AbortSignal) {
  const endClaimed = (answered: unknown) => {
    if (claimer === signal) {
      claimer = undefined;
      for (const mine of claimed.splice(0)) end(mine, answered);
    }
  };
  claimed = claimed.concat(dispatched.splice(0), held?.splice(0) || []);
  claimer = signal;
  signal.addEventListener("abort", (_) => endClaimed(0));
  return endClaimed;
}

// A flush of the live patch renders its claimed acts' update.
export function renderClaimed() {
  for (const mine of claimed) renders(mine);
}

// A dispatch with acts moves its flush to the frame.
export function wrapFlushForActs() {
  // A flush in a dispatch with acts waits for the frame, after the browser read the
  // form or link, where the acts were classified first.
  flushWrapped ||=
    (wrapFlush((flush, flushInFrame) => (_?: never) => {
      // A run no event handler fed renders what a pending `async` action changed.
      if (asyncAct && handledRun !== runId) {
        for (const mine of asyncActs) renders(mine);
      }
      if (dispatched.length) {
        requestAnimationFrame(
          afterRun ? (_) => (flushInFrame(), afterRun!()) : flushInFrame,
        );
      } else {
        flush();
        afterRun?.();
      }
    }),
    1);
}

// Installed by `<action>` and a patch build's `<draft>`: an act's update's render and
// the `<await>`s it starts are the act's.
export function installRenders() {
  installActAwaits(actAwaits);
  track = renders;
  afterRun = runEnded;
}

// An act renders its update in the run `runId` names, and stays open until that run's
// renders are done: an `<await>` that run makes pending is the act's (`actAwaits`).
function renders(mine: Act) {
  if (runActsId !== runId) {
    runActs = [];
    runActsId = runId;
  }
  if (!runActs.includes(mine)) {
    runActs.push(mine);
    mine.n++;
    pendingEffects.push(endRender, mine);
    schedule();
  }
}

function endRender(mine: Act) {
  end(mine, 0);
  renderEnded ||= mine.n ? 0 : 1;
}

function runEnded() {
  if (renderEnded) {
    renderEnded = 0;
    run();
  }
}

// A pending value an act's update rendered keeps the act open until it settles,
// and its settling's render is the act's too; whether one shows the act pending.
function actAwaits(promise: PromiseLike<unknown>) {
  if (runActsId === runId) {
    // A patch's pending value ends with the patch that claims the act.
    if (promise instanceof Promise) {
      for (const mine of runActs) {
        mine.n++;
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
  return mine.p;
}

// An assignment no event handler makes while an `async` action is pending is its function's.
function newestAsyncAct() {
  return window.event ? undefined : asyncActs.at(-1);
}

// The page's handlers of an event run: they feed this run.
function markHandled(_?: unknown): undefined {
  handledRun = runId;
}

// A router's install: a routed link click's or submit's handlers run in an act.
export function routeDispatchActs() {
  routed = 1;
  installDispatchActs(openDispatchAct);
}

// An act in a cancelable dispatch is classified in the next frame, before the
// flush the dispatch moved there renders.
function dispatch(mine: Act) {
  if (dispatched.push(mine) < 2) requestAnimationFrame(classify);
  schedule();
}

function end(mine: Act, answered: unknown) {
  mine.a ||= answered;
  if (!--mine.n) for (const leave of mine.l) leave(mine.a);
}

function classify() {
  const acts = dispatched;
  dispatched = [];
  for (const mine of acts) {
    if (navigating?.(mine.e!)) {
      // A page restored from the back/forward cache answered the acts it left on.
      (held ||=
        (addEventListener("pageshow", (ev) => {
          if (ev.persisted) for (const mine of held!.splice(0)) end(mine, 1);
        }),
        [])).push(mine);
    } else {
      end(mine, 0);
    }
  }
}
