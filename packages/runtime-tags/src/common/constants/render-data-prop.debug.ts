export const PatchRoot = "patchRoot";
export const PatchBuild = "patchBuild";
export const HeldShells = "heldShells";
export const PatchResponse = "patchResponse";
export const Globals = "globals";

type Self = typeof import("./render-data-prop.debug");
export type Value = Self[keyof Self];
