import { decodeAccessor } from "../common/helpers";
import {
  AccessorPrefix,
  type EncodedAccessor,
  ReservedId,
  type Scope,
} from "../common/types";
import { installActShowsPending } from "./control-flow";
import { installFormReset } from "./controllable";
import { navigates } from "./navigates";
import { queueRender, rendering } from "./queue";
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
// The open acts that show their pending state: by a draft they held, or by their
// action's rendered `.pending`; counted where something can show it (`installShowing`).
let showing = 0;
let show: undefined | ((mine: Act) => void);
// Acts in a cancelable dispatch, classified in the frame their flush waits for.
let dispatched: Act[] = [];
// Acts whose dispatch navigates this document: a back/forward cache restore ends them.
let held: Act[] | undefined;
// The changes a link click's or submit's handlers make, and the last action they
// started, whose act the changes join (patches only, `openDispatchAct`).
let dispatchJoins: ((mine: Act) => unknown)[] | undefined;
let dispatchAction: Act | undefined;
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
      if (pending !== 1 && pending) show!(mine);
      try {
        // An action with no function (`<action/busy/>`) only reports its acts.
        const result = readFn ? readFn(scope)(...args) : undefined;
        if (result instanceof Promise) {
          mine.n++;
          // The caller gets its settling once the act has ended with it.
          return result.then(
            (value) => (end(mine, 1), value),
            (error) => {
              end(mine, 0);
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
  installShowing();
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
      // An act takes over a hold an act keeps; any other change starts a hold of its
      // own, unlinking the act holding the last.
      const joined: Hold =
        act && hold && hold.t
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
        show?.(mine);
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
      if (act) {
        join(act);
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
  if (
    ev.type === "submit" ||
    (ev.type === "click" && (ev.target as Element).closest?.("a[href]"))
  ) {
    const mine: Act = { n: 2, a: 0, l: [], e: ev };
    const joins: ((mine: Act) => unknown)[] = (dispatchJoins = []);
    dispatchAction = undefined;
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

// A dispatch with acts moves its flush to the frame.
export function wrapFlushForActs() {
  // A flush in a dispatch with acts waits for the frame, after the browser read the
  // form or link, where the acts were classified first.
  flushWrapped ||=
    (wrapFlush((flush, flushInFrame) => (_?: never) => {
      if (dispatched.length) {
        requestAnimationFrame(flushInFrame);
      } else {
        flush();
      }
    }),
    1);
}

// Installed by what can show an act pending (`<action>`, a patch build's `<draft>`):
// an open act showing its pending state keeps the `<await>` bodies shown.
export function installShowing() {
  installActShowsPending(isShowing);
  show = showAct;
}

function isShowing() {
  return showing;
}

function showAct(mine: Act) {
  if (!mine.p) {
    mine.p = 1;
    showing++;
    mine.l.push(unshow);
  }
}

function unshow() {
  showing--;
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
