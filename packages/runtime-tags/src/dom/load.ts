import {
  AccessorProp,
  type AwaitCounter,
  type BranchScope,
  RendererProp,
  type Scope,
  SignalKey,
  type Template,
} from "../common/types";
import {
  findTryWithPlaceholder,
  renderCatch,
  startAwait,
} from "./control-flow";
import {
  lateRenderPriority,
  queueAsyncRender,
  queueRender,
  runId,
} from "./queue";
import { _content, type Renderer, setupBranch, type SetupFn } from "./renderer";
import { readyIds } from "./resume";
import { insertBranchBefore, syncGen } from "./scope";
import type { Signal } from "./signals";
import { _template } from "./template";

/** Input chunks buffered until the tag's module lands, keyed by the chunk's
 * load so a re-set attribute replaces its own entry: the value, and the
 * `_load_signal` that applies it once its module is cached. */
type LoadValues = Map<Promise<LoadSignal>, [value: unknown, apply: LoadApply]>;
/** A `_load_signal`: applies a chunk's value, and caches the chunk's
 * signal on itself once loaded. */
interface LoadApply extends Signal {
  _?: Signal;
}
interface LoadSignal {
  _: Signal;
}
// One of a load import's triggers: arms its listener, which calls `resolve`.
type LoadTrigger = (resolve: (value?: unknown) => void) => unknown;

// A stand-in signal or load: the callers ignore its result.
const noop = (_?: unknown): any => 0;

export function _load_template(id: string, load: () => Promise<Renderer>) {
  let pending: ReturnType<typeof load> | undefined;
  const lazyTemplate = _template(
    id,
    0,
    0,
    (branch) => {
      const awaitCounter = startAwait(branch);
      branch[AccessorProp.Load] ||= new Map() as LoadValues;
      (pending ||= load()).then(
        (renderer) => {
          Object.assign(lazyTemplate, renderer);
          queueLoaded(branch as BranchScope, awaitCounter, (branch) =>
            insertLoaded(renderer, branch, branch[AccessorProp.StartNode]),
          );
        },
        loadFailed(branch as BranchScope, awaitCounter),
      );
    },
    // A template reading no input has no params signal; the loaded value
    // still has to count as applied so the content inserts.
    _load_signal((_?: never) =>
      (pending ||= load()).then((r) => ({
        _: r[RendererProp.Params] || noop,
      })),
    ),
  ) as Template & Renderer;
  if (MARKO_DEBUG) lazyTemplate[RendererProp.Lazy] = 1;
  return lazyTemplate;
}

export function _load_setup(
  load: () => Promise<{ _: [template: string, walks: string, setup: SetupFn] }>,
) {
  let pending: ReturnType<typeof load> | undefined;
  let renderer: Renderer | undefined;
  const insertCached = (child: BranchScope, marker: ChildNode) =>
    insertLoaded(renderer!, child, marker);

  return (owner: Scope, child: BranchScope, marker: ChildNode) => {
    child[AccessorProp.Load] ||= new Map() as LoadValues;
    if (renderer) {
      // Later in this run, once the rest of the owner's setup has
      // buffered every input chunk for the batch below.
      queueRender(child, insertCached, SignalKey.Unkeyed, marker);
    } else {
      const awaitCounter = startAwait(owner);
      (pending ||= load()).then(
        (mod) => {
          renderer ||= _content("", ...mod._)();
          queueLoaded(child, awaitCounter, (child) =>
            insertLoaded(renderer!, child, marker),
          );
        },
        loadFailed(child, awaitCounter),
      );
    }
  };
}

// Complete the count from the `<try>` even if the branch render is skipped
// or held. An uncaught throw drops this completion with the rest of the run.
function queueLoaded(
  branch: BranchScope,
  awaitCounter: AwaitCounter | undefined,
  render: (branch: BranchScope) => void,
) {
  queueAsyncRender(branch, render);
  if (awaitCounter) {
    // Complete at the start of the late priority, before pending awaits.
    queueRender(
      findTryWithPlaceholder(branch)!,
      completeLoad,
      SignalKey.Unkeyed,
      awaitCounter,
      lateRenderPriority * 1e9,
    );
  }
}

// The last load swaps in server content. Resume after the render flush
// so a failed load cannot discard the streamed effects with its own run.
function completeLoad(_: Scope, counter: AwaitCounter) {
  const resume = counter.m;
  if (!counter.c() && resume) queueMicrotask(resume);
}

// Inserts once each chunk's import resolves, relying on the bundler's import to
// also wait for that chunk's stylesheets.
function insertLoaded(
  renderer: Renderer,
  branch: BranchScope,
  marker: ChildNode,
) {
  // Read when it inserts: a pending `<try>` moves its range into a fragment
  // while its placeholder shows, and back once it is dismissed.
  const parent = (_?: never) => marker.parentNode as Element,
    values = branch[AccessorProp.Load] as LoadValues,
    // Clone and set up in one run: a `<let>` that setup writes into a scope
    // cloned in an earlier run is dropped as stale, and its `<return>` with it.
    create = (_?: never) => {
      syncGen(branch);
      renderer[RendererProp.Clone]!(branch, parent().namespaceURI!);
      branch[AccessorProp.Load] = 0;
      setupBranch(renderer, branch);
    },
    insert = (_?: never) => {
      insertBranchBefore(branch, parent(), marker);
      marker.remove();
    };
  let remaining: number;
  if ((remaining = values.size)) {
    // A `@placeholder` above counts the input's chunks on their own: the count of a load
    // that queued this render completes once this run's renders are done.
    const awaitCounter = startAwait(branch);
    const fail = loadFailed(branch, awaitCounter);
    // Each entry's signal is cached as its chunk lands, so the render
    // applies every entry synchronously.
    values.forEach(([, apply], promise) =>
      promise.then(
        (mod) =>
          (apply._ = mod._) &&
          !--remaining &&
          queueLoaded(branch, awaitCounter, (branch) => {
            create();
            values.forEach(([value, apply]) => apply(branch, value));
            insert();
          }),
        // A rejected input chunk drives the same `@catch` boundary as a setup
        // failure; `remaining = 0` stops later chunks re-firing either arm.
        (error) => remaining > 0 && ((remaining = 0), fail(error)),
      ),
    );
  } else {
    create();
    insert();
  }
}

function loadFailed(scope: BranchScope, awaitCounter?: AwaitCounter) {
  return (error: unknown) => {
    // Release only this load. An inner catch can recover while its ancestor
    // is still waiting for streamed content or another load.
    queueAsyncRender(scope, renderCatch, error);
    if (awaitCounter?.i) completeLoad(scope, awaitCounter);
  };
}

export function _load_signal(load: () => Promise<LoadSignal>): Signal {
  let pending: Promise<LoadSignal> | undefined;
  const apply: LoadApply = (scope: Scope, value: unknown) => {
    // `insertLoaded` reads a buffered chunk's rejection only once the setup chunk
    // lands; when that fails too, the setup's own rejection drives `@catch`.
    if (!pending) (pending = load()).catch(noop);
    if (
      scope[AccessorProp.Load] ||
      (!(AccessorProp.Load in scope) && scope[AccessorProp.Gen] === runId)
    ) {
      (scope[AccessorProp.Load] ||= new Map() as LoadValues).set(pending, [
        value,
        apply,
      ]);
    } else if (apply._) {
      apply._(scope, value);
    } else {
      pending.then(
        (mod) => queueAsyncRender(scope, (apply._ = mod._), value),
        noop,
      );
    }
  };
  return apply;
}

// Waits for the first of a load import's triggers; a resumed page's trigger
// script may already have loaded its module, or be loading it.
export function _load_trigger(
  readyId: string,
  ...triggers: LoadTrigger[]
): <T>(load: () => Promise<T>) => () => Promise<T> {
  let pending: Promise<unknown> | undefined;
  return (load) => (_?: never) =>
    (pending ||= new Promise((resolve: (value?: unknown) => void) => {
      const waiting = (readyIds[readyId] ||= []);
      if (waiting === 1) resolve();
      else {
        waiting.push(resolve);
        triggers.forEach((trigger) => trigger(resolve));
      }
    })).then(load);
}

export function _load_visible_trigger(
  selector: string,
  options?: IntersectionObserverInit,
): LoadTrigger {
  let el: Element | undefined;
  return (resolve) =>
    (el = getSelectorOrResolve(selector, resolve)) &&
    new IntersectionObserver(
      (entries, io) =>
        entries.some((entry) => entry.isIntersecting) &&
        resolve(io.disconnect()),
      options,
    ).observe(el);
}

export function _load_idle_trigger(options?: {
  timeout?: number;
}): LoadTrigger {
  return (resolve) => (self.requestIdleCallback || resolve)(resolve, options);
}

export function _load_event_trigger(
  event: string,
  selector: string,
): LoadTrigger {
  return (resolve) =>
    getSelectorOrResolve(selector, resolve)?.addEventListener(event, resolve, {
      once: true,
    });
}

export function _load_media_trigger(query: string): LoadTrigger {
  let mql: MediaQueryList;
  return (resolve) =>
    (mql = matchMedia(query)).matches
      ? resolve()
      : mql.addEventListener("change", resolve, { once: true });
}

function getSelectorOrResolve(
  selector: string,
  resolve: (value?: unknown) => void,
) {
  return (
    document.querySelector(selector) ||
    (MARKO_DEBUG &&
      console.warn(
        `A lazy load trigger could not find an element matching "${selector}". The module was loaded immediately.`,
      ),
    resolve() as undefined)
  );
}
