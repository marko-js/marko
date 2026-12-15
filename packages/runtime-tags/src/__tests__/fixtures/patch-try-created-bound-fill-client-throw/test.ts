import type { TestConfig } from "../../main.test";

// A branch a patch creates in a live `<try>` throws from client state its `<let>`'s bound
// fill renders: the `@catch` shows, as in a client render.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }],
};
