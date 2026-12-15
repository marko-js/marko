import type { TestConfig } from "../../main.test";

// `@catch`es reading a `$global` key the page does not serialize only in a template, a
// `<define>` body, an `<if>` or a dynamic tag's template: a patch creates each from its shell.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { $global: { label: "g1" } },
    { fail: true, $global: { label: "g2" } },
  ],
};
