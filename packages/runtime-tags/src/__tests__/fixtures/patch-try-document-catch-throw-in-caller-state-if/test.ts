import type { TestConfig } from "../../main.test";

// The document caught a throw in a child's `<if>` its caller's state selects, which a patch
// skips: that `@catch` is the page's, so a patch rendering the body leaves it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [{ data: {} }, { data: {}, n: 1 }],
};
