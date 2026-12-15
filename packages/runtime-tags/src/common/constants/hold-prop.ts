export const Source = "a";
export const Act = "b";
export const Before = "c";
export const BeforeChanged = "d";
export const Answered = "e";

type Self = typeof import("./hold-prop");
export type Value = Self[keyof Self];
