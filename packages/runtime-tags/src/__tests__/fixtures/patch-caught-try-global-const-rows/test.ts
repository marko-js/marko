import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } } },
});

// A caught `<try>`'s `@catch` reads a `<const>` of `$global` in each row of a `<for>`: patches
// changing the key update every row.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [g(true, "a"), g(true, "b"), g(true, "c")],
};
