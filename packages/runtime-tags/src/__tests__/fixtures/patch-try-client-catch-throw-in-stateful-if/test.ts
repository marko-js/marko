import type { TestConfig } from "../../main.test";

// A patch skips the `<if>` client state renders, so only the client sees its throw and
// catches it: that `@catch` is the page's, so a later patch rendering the body leaves it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [{ data: { label: "ok" } }, { data: {} }, { data: {}, n: 1 }],
};
