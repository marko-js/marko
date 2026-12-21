import type { TestConfig } from "../../main.test";

// A row a patch creates in a live `<try>` throws from client state its `<let>` fill renders:
// the `@catch` shows, as in a client render.
export const config: TestConfig = {
  same_input_divergence:
    "Restoring the body after a client throw needs a document load.",
  patches: true,
  steps: [{ items: [] }, { items: [{ id: "a" }] }],
};
