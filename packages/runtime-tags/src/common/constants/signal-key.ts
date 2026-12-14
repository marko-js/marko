// `queueRender`'s keys for renders no binding id keys: below every binding id, so each
// sorts ahead of the keyed renders queued at its scope key.
export const Unkeyed = -1;
// A throw in setup, ahead of the unkeyed renders it queued: a `<try>` body's, or a fill's a
// patch applies. Which of several a `@catch` shows is unspecified.
export const SetupThrow = -2;

type Self = typeof import("./signal-key");
export type Value = Self[keyof Self];
