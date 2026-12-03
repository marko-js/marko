import type { TestConfig } from "../../main.test";

// A child loops over input beside the caller's state: a later input runs only
// the changed row's script, once.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ items: ["p", "q"] }, { items: ["r", "q"] }],
};
