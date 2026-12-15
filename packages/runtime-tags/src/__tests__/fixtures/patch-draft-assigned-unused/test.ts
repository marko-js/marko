import type { TestConfig } from "../../main.test";

// A draft only unused code assigns still takes each value a patch sends.
export const config: TestConfig = {
  patches: true,
  steps: [{ x: "one" }, { x: "two" }],
};
