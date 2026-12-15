import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const g = (label: string) => () => ({
  promise: Promise.reject(new Error("x")),
  $global: { data: { filters: { label } } },
});

// The document's `<await>` rejected into the `@catch`, which reads a `<const>` of `$global`: patches
// changing the key update it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [g("a")(), navigate(g("b")), navigate(g("c"))],
};
