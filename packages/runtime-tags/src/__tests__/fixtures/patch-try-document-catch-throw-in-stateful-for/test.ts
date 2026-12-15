import type { TestConfig } from "../../main.test";

// The document caught a throw in the `<for>` client state renders, which a patch
// skips: the `@catch` is the page's, and the patch rendering the body leaves it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [{ data: {} }, { data: {}, n: 1 }],
};
