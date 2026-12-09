export const PatchBuild = "patchBuild";
export const HeldShells = "heldShells";
export const PatchResponse = "patchResponse";

type Self = typeof import("./render-data-prop.debug");
export type Value = Self[keyof Self];
