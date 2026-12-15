import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } } },
});

// A caught `<try>`'s `@catch` reads a `<const>` of `$global` in an `<if>`'s condition and body:
// patches changing the key update it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [g(true, "a"), g(true, "b"), g(true, "c")],
};
