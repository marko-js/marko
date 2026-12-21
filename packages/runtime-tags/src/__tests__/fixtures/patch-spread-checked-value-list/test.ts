import type { TestConfig } from "../../main.test";

// A claiming spread's `checkedValue` list ships as a list, which checks a box
// whose value it holds.
export const config: TestConfig = {
  patches: true,
  compare_defaults: true,
  steps: [
    { pick: { type: "checkbox", value: "a", checkedValue: ["b"] } },
    { pick: { type: "checkbox", value: "a", checkedValue: ["a", "b"] } },
  ],
};
