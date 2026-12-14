import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { $global: { user: "bob", serializedGlobals: ["user"] } },
    { $global: { user: "ann", serializedGlobals: ["user"] } },
  ],
};
