import type { TestConfig } from "../../main.test";

// A branch a patch creates in a live `<try>` throws from client state its `<let>`'s bound
// fill renders: the `@catch` shows, as in a client render.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [{ show: false }, { show: true }],
};
