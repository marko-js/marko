import type { TestConfig } from "../../main.test";

// A returned body reads a global on resume and returns a value to its caller.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, label: "a", $global: { x: 1, serializedGlobals: ["x"] } },
    { show: true, label: "b", $global: { x: 2, serializedGlobals: ["x"] } },
    { show: false, label: "c", $global: { x: 3, serializedGlobals: ["x"] } },
    { show: true, label: "d", $global: { x: 4, serializedGlobals: ["x"] } },
  ],
};
