import type { TestConfig } from "../../main.test";

// A `@catch` a patch creates throws from client state its `<let>` renders: the outer
// `@catch` shows, as in a client render.
export const config: TestConfig = {
  same_input_divergence:
    "Restoring the body after a client throw needs a document load.",
  patches: true,
  steps: [{}, { fail: true }],
};
