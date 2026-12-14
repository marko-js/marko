// `queueRender`'s keys for renders no binding id keys: below every binding id, so each
// sorts ahead of the keyed renders queued at its scope key.
export const Unkeyed = -1;
// After a live closure or global initializes a local, before its binding and child renders.
export const InitialValue = -0.5;
// Ahead of the unkeyed renders at its scope: a throw in setup (a `<try>` body's, a fill's a patch
// applies; which of several a `@catch` shows is unspecified), or an `<await>` body's pending patches.
export const SetupThrow = -2;

type Self = typeof import("./signal-key");
export type Value = Self[keyof Self];
