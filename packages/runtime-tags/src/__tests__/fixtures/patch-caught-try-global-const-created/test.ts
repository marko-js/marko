import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } } },
});

// A patch catches the `<try>`, creating its `@catch`, which reads a `<const>` of `$global`: later
// patches changing the key update it.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [g(false, "a"), g(true, "b"), g(true, "c"), g(true, "d")],
};
