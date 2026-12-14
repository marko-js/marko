import type { TestConfig } from "../../main.test";

// A child declares a `<define>` and calls it in a branch its input chooses, passing a function
// written in the template: one caller chooses by state, the other by a constant.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }],
};
