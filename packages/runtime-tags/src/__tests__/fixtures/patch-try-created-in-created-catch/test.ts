import type { TestConfig } from "../../main.test";

// A created `@catch` sets up before its patch: its shell builds its `<try>`, whose
// body's shell builds its `<await>` body before the patch reaches the `<await>`.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ msg: "a" }, { fail: true, msg: "b" }],
};
