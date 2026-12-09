import type { TestConfig } from "../../main.test";

// A template a `<let>` holds names a dynamic tag, which a patch never pairs: the
// resumed instance re-runs its `$global` read when a patch changes the member.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, $global: { label: "L1", serializedGlobals: ["label"] } },
    { on: true, $global: { label: "L2", serializedGlobals: ["label"] } },
  ],
};
