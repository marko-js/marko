import type { TestConfig } from "../../main.test";

// A dynamic tag's child a patch creates in a live `<try>` throws from client state its
// `<let>` fill renders: the `@catch` shows, as in a client render.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }],
};
