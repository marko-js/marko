// A patch response's slots: an array, so stopping it drops every slot at once.
export const Stop = 0;
export const Form = 1;
export const Held = 2;
export const Waiting = 3;
export const Apply = 4;
export const Done = 5;

type Self = typeof import("./patch-response-prop");
export type Value = Self[keyof Self];
