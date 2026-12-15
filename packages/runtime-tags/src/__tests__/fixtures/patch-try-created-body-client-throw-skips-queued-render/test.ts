import type { TestConfig } from "../../main.test";

// A fill's throw in a `<try>` body: a render the body already queued (its read of the owner's
// client state) never runs, as in a client render.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [{ show: false }, { show: true }],
};
