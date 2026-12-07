// `queueRender`'s keys for renders no binding id keys: below every binding id, so each
// sorts ahead of the keyed renders queued at its scope key.
export const Unkeyed = -1;
// A `<try>` body's setup throw, ahead of the unkeyed renders that setup queued.
export const SetupThrow = -2;

type Self = typeof import("./signal-key");
export type Value = Self[keyof Self];
