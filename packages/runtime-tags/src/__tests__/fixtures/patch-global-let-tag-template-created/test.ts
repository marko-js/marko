import type { TestConfig } from "../../main.test";

// The `<let>` holding the template sits in a branch a patch creates, whose setup
// subscribes the instance's `$global` read.
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      show: false,
      on: true,
      $global: { label: "L1", serializedGlobals: ["label"] },
    },
    {
      show: true,
      on: true,
      $global: { label: "L1", serializedGlobals: ["label"] },
    },
    {
      show: true,
      on: true,
      $global: { label: "L2", serializedGlobals: ["label"] },
    },
  ],
};
