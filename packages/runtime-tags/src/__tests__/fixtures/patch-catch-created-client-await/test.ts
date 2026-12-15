import type { TestConfig } from "../../main.test";

// A created `@catch` whose only writes are its client-settled `<await>` body's, which the
// server's copy writes after the catch renders: the entry carries the patch they land in.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [{ msg: "a" }, { fail: true, msg: "b" }],
};
