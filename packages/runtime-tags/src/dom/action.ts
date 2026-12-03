import { decodeAccessor } from "../common/helpers";
import {
  AccessorPrefix,
  type EncodedAccessor,
  ReservedId,
  type Scope,
} from "../common/types";
import { installFormReset } from "./controllable";
import { navigates } from "./navigates";
import { queueRender, rendering } from "./queue";
import { _resumed } from "./resume";
import { schedule, wrapFlush } from "./schedule";
import { _const, _let, type Signal, type SignalFn } from "./signals";

/** An act: its open waits, whether one got an answer, the leaves of what it
 * holds (each told whether it got one), its event until classified, and for a
 * dispatch's (`openDispatchAct`) the changes its handlers made, which a claim joins. */
type Act = {
  n: number;
  a: unknown;
  l: Leave[];
  e?: Event;
  r?: ((leaves: Leave[]) => unknown)[];
};
type Leave = (answered: unknown) => void;
/** A draft's hold: its latest source, the acts holding it, what the draft showed
 * before the first of them and whether that was a change, and whether one got an answer. */
type Hold = { s: unknown; n: number; b: unknown; o: unknown; a: unknown };
type Action = ((...args: unknown[]) => unknown) & { pending: boolean };

// The act running synchronously: a draft assigned now joins it.
let act: Act | undefined;
// Acts in a cancelable dispatch, classified in the frame their flush waits for.
let dispatched: Act[] = [];
// Acts whose dispatch navigates this document: a back/forward cache restore ends them.
let held: Act[] | undefined;
// The changes a link click's or submit's handlers make, which its navigation's
// claim makes its act's (patches only, `openDispatchAct`).
let dispatchJoins: ((leaves: Leave[]) => unknown)[] | undefined;
// The live patch's signal and the acts it claimed (`claimActs`).
let claimer: AbortSignal | undefined;
let claimed: Act[] = [];
let flushWrapped: undefined | 1;
// Set by `<action>`, whose act a native navigation holds: a dispatch act alone
// (a patch build's `<draft>`) is the navigation's to claim, or nothing's.
let navigating: undefined | typeof navigates;

/** An `<action>`'s variable: each call is an act, and `.pending` is whether any of
 * its scope's acts is open. `pending` is the `.pending` signal, or `1` where the
 * variable escapes, which then gets a new callable on each change. */
export function _action(
  store: Signal<Action>,
  id: EncodedAccessor,
  readFn?: (scope: Scope) => Function,
  pending?: 1 | ((_?: never) => Signal<boolean>),
  registerId?: string,
) {
  const key = MARKO_DEBUG
    ? +(id as string).slice((id as string).lastIndexOf("/") + 1)
    : (id as number);
  const create = (scope: Scope, open = { n: 0 }) => {
    const flip = (_?: unknown) => {
      if (pending === 1) {
        store(scope, create(scope, open));
      } else {
        call.pending = !!open.n;
        if (pending) {
          schedule();
          queueRender(scope, pending(), key, call.pending);
        }
      }
    };
    const call = ((...args: unknown[]) => {
      const mine: Act = { n: 1, a: 0, l: [(_) => --open.n || flip()] };
      open.n++ || flip();
      // An action with no function (`<action/busy/>`) only reports its acts.
      return runAct(mine, (_?: never) => {
        if (readFn) return readFn(scope)(...args);
      });
    }) as Action;
    call.pending = !!open.n;
    return call;
  };
  wrapFlushForActs();
  navigating = navigates;
  if (registerId) _resumed[registerId] = create;
  return (scope: Scope) => store(scope, create(scope));
}

export { _action as _action_resume };

/** A `<draft>`'s variable: it shows its source as a `<const>` does until assigned.
 * An act holds what it assigns until it ends; an assignment outside any keeps. */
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
      // An act joins a hold acts keep; any other change starts a hold of its own,
      // unlinking the acts holding the last.
      const joined: Hold =
        act && hold && hold.n
          ? hold
          : (scope[holdAccessor] = {
              s: hold ? hold.s : shown,
              n: 0,
              b: shown,
              o: !!hold,
              a: 0,
            });
      const join = (leaves: Leave[]) => {
        joined.n++;
        leaves.push((answered) => {
          if (
            scope[holdAccessor] === joined &&
            ((joined.a ||= answered), !--joined.n)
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
      if (act) {
        join(act.l);
      } else if (dispatchJoins) {
        // Outside any act until the dispatch's navigation claims it, if still the latest.
        dispatchJoins.push(
          (leaves) => scope[holdAccessor] === joined && join(leaves),
        );
      }
      assign(scope, value);
    }
    return value;
  };
}

// Runs `run` as `mine`'s synchronous part; a promise it returns, and a cancelable
// dispatch it runs in, each hold it open until they end.
function runAct<T>(mine: Act, run: () => T): T {
  const prev = act;
  const ev = window.event;
  act = mine;
  try {
    const result = run();
    if (result instanceof Promise) {
      mine.n++;
      // The caller gets its settling once the act has ended with it.
      return result.then(
        (value) => (end(mine, 1), value),
        (error) => {
          end(mine, 0);
          throw error;
        },
      ) as T;
    }
    return result;
  } finally {
    act = prev;
    if (ev?.cancelable) {
      mine.n++;
      mine.e = ev;
      dispatch(mine);
    }
    end(mine, 0);
  }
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

// A link click's or submit's handlers make their changes in an act its navigation
// claims; unclaimed, they stay outside any act (patches only, installed by `<draft>`).
export function openDispatchAct(ev: Event) {
  if (
    ev.type === "submit" ||
    (ev.type === "click" && (ev.target as Element).closest?.("a[href]"))
  ) {
    const mine: Act = { n: 2, a: 0, l: [], e: ev, r: (dispatchJoins = []) };
    dispatch(mine);
    return (_?: never) => {
      dispatchJoins = undefined;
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
  for (const mine of dispatched.splice(0).concat(held?.splice(0) || [])) {
    for (const join of mine.r || []) join(mine.l);
    claimed.push(mine);
  }
  claimer = signal;
  signal.addEventListener("abort", (_) => endClaimed(0));
  return endClaimed;
}

// A dispatch with acts moves its flush to the frame.
export function wrapFlushForActs() {
  flushWrapped ||= (wrapFlush(flushOrDefer), 1);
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

// A flush in a dispatch with acts waits for the frame, after the browser read the
// form or link, where the acts were classified first.
function flushOrDefer(flush: () => void, flushInFrame: () => void) {
  return (_?: never) => {
    if (dispatched.length) {
      requestAnimationFrame(flushInFrame);
    } else {
      flush();
    }
  };
}

function classify() {
  const acts = dispatched;
  dispatched = [];
  for (const mine of acts) {
    if (navigating?.(mine.e!)) {
      (held ||= listenForRestore()).push(mine);
    } else {
      end(mine, 0);
    }
  }
}

// A page restored from the back/forward cache answered the acts it left on.
function listenForRestore(): Act[] {
  addEventListener("pageshow", (ev) => {
    if (ev.persisted) for (const mine of held!.splice(0)) end(mine, 1);
  });
  return [];
}
