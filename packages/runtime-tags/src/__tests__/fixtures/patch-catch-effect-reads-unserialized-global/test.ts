import type { TestConfig } from "../../main.test";

// A `@catch` reading a `$global` key the page does not serialize only in an effect: the
// patch creates it, and its effect reads the client's `$global`, as on a fresh load.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { $global: { label: "g1" } },
    { fail: true, $global: { label: "g2" } },
  ],
};
