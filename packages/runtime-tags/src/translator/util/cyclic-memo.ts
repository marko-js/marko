import { type Opt, reduce } from "./optional";
import { createOutputMap, createOutputRecord } from "./state";

// Every cyclic memo's running computations, outermost first, numbered as they start:
// a cycle may close through another memo, whose computations are then as provisional.
let computations = 0;
const running: number[] = [];
// The outermost and innermost depth in `running` of a computation whose cycle answer
// the current one took.
let provisionalAt = Infinity;
let provisionalTo = -1;

interface ProvisionalAnswer<R> {
  result: R;
  at: number;
  to: number;
  computation: number;
}

// A memo whose computation may re-ask itself through a cycle: a re-ask
// answers `cycleAnswer`, and a computation that consumed one does not cache.
export function createCyclicMemo<K extends object, R>(
  compute: (key: K) => R,
  cycleAnswer: R,
): (key: K) => R;
export function createCyclicMemo<K extends object, R, C>(
  compute: (key: K, context: C) => R,
  cycleAnswer: R,
  context: C,
): (key: K) => R;
export function createCyclicMemo<K extends object, R, C>(
  compute: (key: K, context: C | undefined) => R,
  cycleAnswer: R,
  context?: C,
): (key: K) => R {
  const cache = new WeakMap<K, R>();
  const computing = new Map<K, number>();
  // Asked again while the computations it took cycle answers from run, a key's walk
  // meets the same ones, unless it took one from a computation of its own.
  const provisional = new WeakMap<K, ProvisionalAnswer<R>>();
  return (key) => {
    const cached = cache.get(key);
    if (cached !== undefined || cache.has(key)) return cached as R;
    const at = computing.get(key);
    if (at !== undefined) {
      takeCycleAnswers(at, at);
      return cycleAnswer;
    }
    const answer = provisional.get(key);
    if (answer && running[answer.to] === answer.computation) {
      takeCycleAnswers(answer.at, answer.to);
      return answer.result;
    }
    const depth = running.push(computations++) - 1;
    computing.set(key, depth);
    const outerProvisionalAt = provisionalAt;
    const outerProvisionalTo = provisionalTo;
    provisionalAt = Infinity;
    provisionalTo = -1;
    // The walk state outlives a compile (a diagnostic may throw
    // mid-walk), so every exit restores it.
    try {
      const result = compute(key, context);
      if (provisionalAt >= depth) {
        cache.set(key, result);
      } else if (provisionalTo < depth) {
        provisional.set(key, {
          result,
          at: provisionalAt,
          to: provisionalTo,
          computation: running[provisionalTo],
        });
      }
      return result;
    } finally {
      computing.delete(key);
      running.pop();
      if (provisionalAt >= depth) {
        provisionalAt = outerProvisionalAt;
        provisionalTo = outerProvisionalTo;
      } else {
        takeCycleAnswers(outerProvisionalAt, outerProvisionalTo);
      }
    }
  };
}

function takeCycleAnswers(at: number, to: number) {
  if (at < provisionalAt) provisionalAt = at;
  if (to > provisionalTo) provisionalTo = to;
}

// A memo of settled facts per output (the analysis asks its own), made when
// first asked.
export function createOutputMemo<K extends object, R>(
  compute: (key: K) => R,
  cycleAnswer: R,
) {
  const getMemo = createOutputRecord(() =>
    createCyclicMemo(compute, cycleAnswer),
  );
  return (key: K) => getMemo()(key);
}

// Each file's pass memos, one slot per `createPassMemo`: the analysis's, which a solve
// pass clears in one list, and an output's, of settled reasons. One no pass asks costs nothing.
let passMemoCount = 0;
const getPassMemos = createOutputRecord(() => {
  // Pushed rather than filled, so the array is packed on every Node version.
  const memos: (((key: never) => unknown) | undefined)[] = [];
  while (memos.length < passMemoCount) memos.push(undefined);
  return memos;
});

// A memo over the reasons of the moment, asked afresh each solve pass and by each output
// once they settle. `compute` takes `context` after the key, so it needs no closure.
export function createPassMemo<K extends object, R>(
  compute: (key: K) => R,
  cycleAnswer: R,
): (key: K) => R;
export function createPassMemo<K extends object, R, C>(
  compute: (key: K, context: C) => R,
  cycleAnswer: R,
  context: C,
): (key: K) => R;
export function createPassMemo<K extends object, R, C>(
  compute: (key: K, context: C | undefined) => R,
  cycleAnswer: R,
  context?: C,
): (key: K) => R {
  const index = passMemoCount++;
  return (key: K): R => {
    const memos = getPassMemos();
    let memo = memos[index] as ((key: K) => R) | undefined;
    if (!memo) {
      memos[index] = memo = createCyclicMemo(compute, cycleAnswer, context);
    }
    return memo(key);
  };
}

export function resetPassMemos() {
  const memos = getPassMemos();
  for (let i = 0; i < memos.length; i++) memos[i] = undefined;
}

// An object and a property path (`true` for all), interned so a memo keyed by
// it shares one cycle protocol per path.
type MemoPath = Opt<string> | true;
type PathKey<K> = [K, MemoPath];
interface PathKeys<K> {
  value: PathKey<K> | undefined;
  all: PathKey<K> | undefined;
  properties: Map<string, PathKeys<K>> | undefined;
}

// One key per object and property path, the same each time an analysis or an
// output asks it.
export function createPathKeys<K extends object>() {
  const keys = createOutputMap<K, PathKeys<K>>();
  return (key: K, path: MemoPath): PathKey<K> => {
    const pathKeys = keys.ensure(key, createPathKeysRecord);
    return path === true
      ? (pathKeys.all ??= [key, path])
      : (reduce(path, ensurePropKeys<K>, pathKeys).value ??= [key, path]);
  };
}

// The keys under `property`, made on first use.
function ensurePropKeys<K>(pathKeys: PathKeys<K>, property: string) {
  let next = pathKeys.properties?.get(property);
  if (!next) {
    (pathKeys.properties ??= new Map()).set(
      property,
      (next = createPathKeysRecord()),
    );
  }
  return next;
}

// Every record starts with all its fields, so all share one object shape.
function createPathKeysRecord<K>(): PathKeys<K> {
  return { value: undefined, all: undefined, properties: undefined };
}
