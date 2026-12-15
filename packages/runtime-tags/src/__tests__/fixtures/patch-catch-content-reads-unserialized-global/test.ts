import type { TestConfig } from "../../main.test";

// A child's `@catch` rendering content its caller passes, which reads a `$global` key the
// page does not serialize: a patch catching the child's try creates it from its shell.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { $global: { label: "g1" } },
    { fail: true, $global: { label: "g2" } },
  ],
};
