import type { TestConfig } from "../../main.test";

// A created `@catch` whose only writes are its client-settled `<await>` body's, which the
// server's copy writes after the catch renders: the entry carries the patch they land in.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ msg: "a" }, { fail: true, msg: "b" }],
};
