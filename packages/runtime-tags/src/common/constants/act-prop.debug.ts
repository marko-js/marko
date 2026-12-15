export const Open = "open";
export const Answered = "answered";
export const OnEnd = "onEnd";
export const ShowsPending = "showsPending";

type Self = typeof import("./act-prop.debug");
export type Value = Self[keyof Self];
