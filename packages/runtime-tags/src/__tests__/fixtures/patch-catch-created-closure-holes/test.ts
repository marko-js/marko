import type { TestConfig } from "../../main.test";

// A `@catch` a patch creates renders params beside its error: its renderer's
// setup renders what reads no error, so the patch fills only the error's holes.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ msg: "a" }, { fail: true, msg: "b" }],
};
