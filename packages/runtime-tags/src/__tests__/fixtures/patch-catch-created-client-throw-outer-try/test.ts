import type { TestConfig } from "../../main.test";

// A `@catch` a patch creates throws from client state its `<let>` renders: the outer
// `@catch` shows, as in a client render.
export const config: TestConfig = {
  patches: true,
  steps: [{}, { fail: true }],
};
