import type { TestConfig } from "../../main.test";

const g = (label: string) => () => ({
  p: Promise.resolve("v"),
  $global: { data: { filters: { fail: true, label } } },
});

// A caught `<try>`'s `@catch` reads a `<const>` of `$global` in an `<await>`'s body: patches changing
// the key update it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [g("a")(), g("b")(), g("c")()],
};
