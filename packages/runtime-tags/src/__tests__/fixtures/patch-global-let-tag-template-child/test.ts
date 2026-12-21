import type { TestConfig } from "../../main.test";

// The template a `<let>` holds reads no `$global` itself; a child it renders does.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, $global: { label: "L1", serializedGlobals: ["label"] } },
    { on: true, $global: { label: "L2", serializedGlobals: ["label"] } },
  ],
};
