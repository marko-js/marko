export const PatchRoot = "s";
export const PatchBuild = "n";
export const HeldShells = "k";
export const PatchResponse = "o";
export const Globals = "g";

type Self = typeof import("./render-data-prop");
export type Value = Self[keyof Self];
