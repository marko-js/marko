import type { TestConfig } from "../../main.test";

// A template a `<let>` holds passes to a child that names a dynamic tag with it, which a
// patch never pairs: the resumed instance re-runs its `$global` read when a patch changes it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, $global: { label: "L1", serializedGlobals: ["label"] } },
    { on: true, $global: { label: "L2", serializedGlobals: ["label"] } },
  ],
};
