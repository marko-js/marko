import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, $global: { user: "bob", serializedGlobals: ["user"] } },
    { show: true, $global: { user: "ann", serializedGlobals: ["user"] } },
    { show: false, $global: { user: "cat", serializedGlobals: ["user"] } },
  ],
};
