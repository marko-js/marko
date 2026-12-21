import type { TestConfig } from "../../main.test";

// A `<try>` a patch creates throws from client state its `<let>` fill renders: its
// `@catch` shows, as in a client render.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ show: false }, { show: true }],
};
