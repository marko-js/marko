import type { TestConfig } from "../../main.test";

const g = (label: string, suffix: string) => ({
  suffix,
  $global: { data: { filters: { fail: true, label } } },
});

// A caught `<try>`'s `@catch` reads a `<const>` joining a `$global` key and an input: patches
// changing either update it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [g("a", "1"), g("b", "1"), g("b", "2"), g("c", "3")],
};
