export const Source = "source";
export const Act = "act";
export const Before = "before";
export const BeforeChanged = "beforeChanged";
export const Answered = "answered";

type Self = typeof import("./hold-prop.debug");
export type Value = Self[keyof Self];
