import type { TestConfig } from "../../main.test";

// A fill's throw in a `<try>` body: a render the body already queued (its read of the owner's
// client state) never runs, as in a client render.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ show: false }, { show: true }],
};
