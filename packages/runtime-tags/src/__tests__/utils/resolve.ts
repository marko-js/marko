declare global {
  var __RESOLVE_STATE__: {
    generation: number;
    lastId: number;
    promises: Map<number, Promise<number>>;
  };
}

const state = (globalThis.__RESOLVE_STATE__ ||= {
  generation: 0,
  lastId: 0,
  promises: new Map(),
});

export function resetResolveState() {
  // Bump the generation so still-pending tick() chains are seen as stale.
  state.generation++;
  state.lastId = 0;
  state.promises = new Map();
}

export type Wait = typeof wait;
export const wait = Object.assign(
  async () => {
    let id: number;
    let nextId: number | undefined;
    do {
      id = await getSharedPromise(nextId);
      await new Promise((r) => setImmediate(r));
      nextId = state.promises.size;
    } while (id !== nextId);
  },
  {
    wait: true,
  },
);

export function after(id: number): Wait {
  return Object.assign(
    async () => {
      await getSharedPromise(id);
      await new Promise((r) => setImmediate(r));
    },
    {
      wait: true,
    },
  );
}

// Settles once every shared promise made so far has (each waits on the one
// before); unlike `wait`, it makes none of its own.
export function waitForPendingPromises() {
  return state.promises.get(state.promises.size);
}

export type FlushType = "stream" | "raf" | "idle" | "visible" | "media";
export type Flush = { flushType: FlushType };

export const flush = Object.assign(() => {}, {
  flushType: "stream" as const,
});

export const flushRAF = Object.assign(() => {}, {
  flushType: "raf" as const,
});

export const flushIdle = Object.assign(() => {}, {
  flushType: "idle" as const,
});

export const flushVisible = Object.assign(() => {}, {
  flushType: "visible" as const,
});

export const flushMedia = Object.assign(() => {}, {
  flushType: "media" as const,
});

export type Destroy = typeof destroy;
export const destroy = Object.assign(() => {}, {
  destroy: true,
});

// A step whose error is the point: a function, or a navigation (a patch) whose
// render throws after it applied.
export type Throws = ((...args: any[]) => void) & { throws: true };
export function throws<T extends ((...args: any[]) => void) | Navigate>(
  step: T,
) {
  return Object.assign(step, { throws: true as const });
}

// Lands the lazy load scripts a fixture's `hold_load` kept in flight.
export type Release = typeof release;
export const release = Object.assign(async () => {}, { release: true });

export function isRelease(value: any): value is Release {
  return typeof value === "function" && value.release;
}

// A step that is no page action (an assertion, a probe, instrumentation): the
// log names it by its function's name instead of printing its body, and later
// patches still compare with a fresh render.
export type Named = ReturnType<typeof named>;
export function named(fn: (document: Document) => unknown) {
  return Object.assign(fn, { named: true });
}

export function isWait(value: any): value is Wait {
  return typeof value === "function" && value.wait;
}

export function isFlush(value: any): value is Flush {
  return typeof value === "function" && value.flushType !== undefined;
}

export function isDestroy(value: any): value is Destroy {
  return typeof value === "function" && value.destroy;
}

export function isThrows(value: any): value is Throws {
  return !!value?.throws;
}

// A function input is built as the step runs, so a promise it creates
// (`resolveAfter`) starts pending at that render rather than at setup.
// `betweenFlushes` returning `"abandon"` aborts the response there, and
// `"supersede"` stops sending it, leaving it to the next `patch()`.
export type Navigate = {
  navigateInput: Record<string, unknown> | (() => Record<string, unknown>);
  betweenFlushes?: (document: Document) => unknown;
  /** Clicks or submits: the navigation starts in that dispatch, as a router's. */
  from?: (document: Document) => unknown;
};
export function navigate(
  input: Navigate["navigateInput"],
  betweenFlushes?: (document: Document) => unknown,
  from?: (document: Document) => unknown,
): Navigate {
  return { navigateInput: input, betweenFlushes, from };
}
export function isNavigate(value: any): value is Navigate {
  return (
    typeof value === "object" && value !== null && "navigateInput" in value
  );
}

export function isNamed(value: any): value is Named {
  return typeof value === "function" && value.named;
}

export function resolveAfter<T>(value: T, id?: number) {
  const promise = getSharedPromise(id);
  return Object.assign(
    promise.then(() => {
      return value;
    }),
    { value },
  );
}
export function rejectAfter<T extends Error>(value: T, id?: number) {
  const promise = getSharedPromise(id);
  return Object.assign(
    promise.then(() => {
      throw value;
    }),
    { value },
  );
}

function getSharedPromise(id: number = state.lastId + 1): Promise<number> {
  if (id < 1) {
    return Promise.resolve(0);
  }

  let promise = state.promises.get(id);
  if (!promise) {
    const { generation } = state;
    promise = getSharedPromise(id - 1).then(() => tick(generation));
    state.promises.set(id, promise);
  }
  return promise;
}

function tick(generation: number) {
  return new Promise<number>((r) => {
    setTimeout(() => {
      setImmediate(() => {
        setTimeout(() => {
          // A tick still pending from an earlier generation must not advance
          // lastId, or the next phase's wait() would never converge.
          r(generation === state.generation ? ++state.lastId : state.lastId);
        });
      });
    });
  });
}
