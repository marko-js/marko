// One entry per owner and registration, shared by resume and later patches.
export const Response = 0;
export const Function = 1;
export const Globals = 2;

type Self = typeof import("./bound-fn-prop");
export type Value = Self[keyof Self];
