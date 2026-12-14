import type { TestConfig } from "../../main.test";

// A template the page passes renders in structure no patch pairs (see the template):
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, $global: { label: "L1", serializedGlobals: ["label"] } },
    { on: true, $global: { label: "L2", serializedGlobals: ["label"] } },
  ],
};
