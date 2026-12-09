import type { TestConfig } from "../../main.test";

// No patch changes either promise, and the inner body's only write is the `<const>`
// its effect reads: the patch still writes it, so the effect runs again.
export const config: TestConfig = {
  patches: true,
  steps: [{ n: 1 }, { n: 2 }],
};
