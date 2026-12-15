import { branchesEnabled, withBranches } from "../common/helpers";
import {
  AccessorProp,
  PendingRenderProp,
  type Scope,
  SignalKey,
} from "../common/types";
import type { Signal } from "./signals";

export type PendingRender = {
  [PendingRenderProp.Key]: number;
  [PendingRenderProp.Scope]: Scope;
  [PendingRenderProp.Signal]: Signal<any, any>;
  [PendingRenderProp.Value]: unknown;
  [PendingRenderProp.Gen]: number;
  [PendingRenderProp.Pending]?: 0 | 1;
};

export let rendering: undefined | 0 | 1;
export let runId = 2; // resumed scopes get `1`
export let pendingEffects: unknown[] = [];
let pendingRenders: PendingRender[] = [];
// Debug only: the run each render last ran in.
const ranRenders = /*@__PURE__*/ new WeakMap<PendingRender, number>();

export function queueRender<T, U extends Scope = Scope>(
  scope: U,
  signal: Signal<T, U>,
  signalKey: number,
  value?: T,
  scopeKey = scope[AccessorProp.Id],
) {
  let render: PendingRender | undefined;
  // Slots live at the signal key (small indexes stay fast elements);
  // accessors are strings and pending counters use complemented keys.
  if (signalKey >= 0 && (render = scope[signalKey])) {
    render[PendingRenderProp.Value] = value;
    if (
      render[PendingRenderProp.Gen] === runId ||
      (catchEnabled && render[PendingRenderProp.Pending])
    ) {
      if (
        MARKO_DEBUG &&
        !render[PendingRenderProp.Pending] &&
        ranRenders.get(render) === runId
      ) {
        console.error(
          "A render was queued again after it ran in this update, so its latest value is dropped. This is a bug in Marko.",
        );
      }
      return;
    }
    render[PendingRenderProp.Gen] = runId;
  } else {
    render = {
      // Orders pending renders across scopes; signal keys are per-section
      // binding ids, so they always fit well below the 1e6 scale.
      [PendingRenderProp.Key]: scopeKey * 1e6 + signalKey,
      [PendingRenderProp.Scope]: scope,
      [PendingRenderProp.Signal]: signal,
      [PendingRenderProp.Value]: value,
      [PendingRenderProp.Gen]: runId,
    };
    if (signalKey >= 0) scope[signalKey] = render;
  }
  queuePendingRender(render);
}

// `installBranchRenders` routes some renders into a branch's own heap.
export let queuePendingRender = (render: PendingRender) => {
  let i = pendingRenders.length;
  while (i) {
    const parentIndex = (i - 1) >> 1;
    const parent = pendingRenders[parentIndex];
    if (render[PendingRenderProp.Key] - parent[PendingRenderProp.Key] >= 0)
      break;
    pendingRenders[i] = parent;
    i = parentIndex;
  }
  pendingRenders[i] = render;
};

// A dynamic tag's branch, or the scopes a lazy tag's module clones, come after
// the owner's walk and sort after the variable's readers; their renders run
// from a heap of their own instead, as one render where a static child's sort.
export function createBranchRenders(
  scope: Scope,
  scopeKey: number,
): PendingRender {
  return {
    // Match `SignalKey.Unkeyed`. Adding it directly emits `+ -1` in dynamic tags.
    [PendingRenderProp.Key]: scopeKey * 1e6 - 1,
    [PendingRenderProp.Scope]: scope,
    [PendingRenderProp.Signal]: runBranchRenders,
    [PendingRenderProp.Value]: [],
    [PendingRenderProp.Gen]: 0,
  };
}

export function installBranchRenders() {
  const queue = queuePendingRender;
  queuePendingRender = (render) => {
    const branchRenders =
      render[PendingRenderProp.Scope][AccessorProp.ClosestBranch]?.[
        AccessorProp.BranchRenders
      ];
    if (branchRenders) {
      // A heap a thrown update left is dropped like `pendingRenders`, unless
      // a pending `<try>` holds its render.
      if (
        branchRenders[PendingRenderProp.Gen] !== runId &&
        !branchRenders[PendingRenderProp.Pending]
      ) {
        branchRenders[PendingRenderProp.Value] = [];
      }
      branchRenders[PendingRenderProp.Gen] = runId;
      const renders = branchRenders[PendingRenderProp.Value] as PendingRender[];
      if (!renders.length) queuePendingRender(branchRenders);
      const prev = pendingRenders;
      pendingRenders = renders;
      queue(render);
      pendingRenders = prev;
    } else {
      queue(render);
    }
  };
}

function runBranchRenders(_scope: Scope, renders: PendingRender[]) {
  runRenders(renders);
}

export function queueEffect<S extends Scope>(scope: S, fn: (scope: S) => void) {
  pendingEffects.push(fn, scope);
}

// A rejected flush drops its effects, but still ends the actions waiting on it.
let endActs: (() => void) | undefined;
export function installEndActs(end: () => void) {
  endActs = end;
}

export function run() {
  const effects = pendingEffects;
  try {
    rendering = 1;
    runRenders();
  } finally {
    runId++;
    rendering = 0;
    pendingRenders = [];
    pendingEffects = [];
    endActs?.();
  }
  runEffects(effects);
}

// A patch applies its entries inside the run that renders them, which `run`
// ends and `abortRun` drops (`patches/apply`).
export function startRun() {
  rendering = 1;
}

// Discards a rejected flush's queued work and retires its run id, so
// residue (fresh `Gen`s, queued checks) can never match later.
export function abortRun() {
  runId++;
  rendering = 0;
  pendingRenders = [];
  pendingEffects = [];
  endActs?.();
}

export function queueAsyncRender<T, U extends Scope = Scope>(
  scope: U,
  signal: Signal<T, U>,
  value?: T,
) {
  // Existing pending work already owns a scheduled flush.
  if (!pendingRenders.length) queueMicrotask(run);
  queueRender(scope, signal, SignalKey.Unkeyed, value);
}

// An action can finish outside a render. Flush its updates before paint.
export function queueAsyncRun() {
  if (!pendingRenders.length) queueMicrotask(run);
}

// Each priority has 1e9 scope keys. The bundler inlines the small priority
// across lazy chunks and folds the multiplication at each use.
export const lateRenderPriority = 1;

// Adding the scope id puts pending awaits after load completions in this heap.
export function queueLateRender<T, U extends Scope = Scope>(
  scope: U,
  signal: Signal<T, U>,
  value?: T,
) {
  if (!pendingRenders.length) queueMicrotask(run);
  queueRender(
    scope,
    signal,
    SignalKey.Unkeyed,
    value,
    scope[AccessorProp.Id] + lateRenderPriority * 1e9,
  );
}

export function prepareEffects(fn: () => void): unknown[] {
  const prevRenders = pendingRenders;
  const prevEffects = pendingEffects;
  const preparedEffects = (pendingEffects = []);
  pendingRenders = [];

  try {
    rendering = 1;
    fn();
    runRenders();
  } finally {
    runId++;
    rendering = 0;
    pendingRenders = prevRenders;
    pendingEffects = prevEffects;
  }
  return preparedEffects;
}

export let runEffects = (effects: unknown[]) => {
  for (let i = 0; i < effects.length;) {
    (effects[i++] as (scope: Scope) => void)(effects[i++] as Scope);
  }
};

let runRender = (render: PendingRender) => {
  // Skip renders whose branch was destroyed; short-circuits to a single flag
  // check for apps without branches.
  if (
    !branchesEnabled ||
    render[PendingRenderProp.Scope][AccessorProp.ClosestBranch]?.[
      AccessorProp.Gen
    ] !== 0
  ) {
    render[PendingRenderProp.Signal](
      render[PendingRenderProp.Scope],
      render[PendingRenderProp.Value],
    );
  }
};

export let catchEnabled: undefined | 1;
// The catch machinery lives in `catch.feat`; it installs by replacing the
// plain dispatchers, which imported bindings cannot reassign directly.
export function installCatch(
  catchEffects: typeof runEffects,
  wrapRender: (base: typeof runRender) => typeof runRender,
) {
  catchEnabled = 1;
  withBranches();
  runEffects = catchEffects;
  runRender = wrapRender(runRender);
}

export function runRenders(renders = pendingRenders) {
  while (renders.length) {
    const render = renders[0];
    const item = renders.pop()!;
    const length = renders.length;

    if (length) {
      let i = 0;
      let child: number;
      while ((child = i * 2 + 1) < length) {
        if (
          child + 1 < length &&
          renders[child + 1][PendingRenderProp.Key] -
            renders[child][PendingRenderProp.Key] <
            0
        ) {
          child++;
        }
        if (
          renders[child][PendingRenderProp.Key] - item[PendingRenderProp.Key] >=
          0
        )
          break;
        renders[i] = renders[child];
        i = child;
      }

      renders[i] = item;
    }

    if (MARKO_DEBUG) ranRenders.set(render, runId);
    runRender(render);
  }
}
