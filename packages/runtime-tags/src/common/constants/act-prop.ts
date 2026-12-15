export const Open = "a";
export const Answered = "b";
export const OnEnd = "c";
export const ShowsPending = "d";

type Self = typeof import("./act-prop");
export type Value = Self[keyof Self];
