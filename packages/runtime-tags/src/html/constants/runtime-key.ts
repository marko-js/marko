export const Walk = ".w";
export const Resume = ".r";
export const Ready = ".b";
export const Embedded = ".e";
export const Scripts = ".j";

type Self = typeof import("./runtime-key");
export type Value = Self[keyof Self];
