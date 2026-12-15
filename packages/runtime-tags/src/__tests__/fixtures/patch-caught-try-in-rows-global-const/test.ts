import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } } },
});

// Each row of a `<for>` holds a caught `<try>` whose `@catch` reads a `<const>` of `$global` beside
// the row's item: patches changing the key update each `@catch`.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [g(true, "a"), g(true, "b"), g(true, "c")],
};
