import type { TestConfig } from "../../main.test";

// A `@catch` reading no error but a `$global` key the page does not serialize: a patch
// catching its try creates it from its shell, which writes the key's value.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { msg: "a", $global: { label: "g1" } },
    { fail: true, msg: "b", $global: { label: "g2" } },
  ],
};
