import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } } },
});

// A caught `<try>`'s `@catch` passes a member of a `<const>` of `$global` to a child: patches
// changing the key update the child.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [g(true, "a"), g(true, "b"), g(true, "c")],
};
