import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } }, serializedGlobals: ["data"] },
});

// A child whose `<try>` body reads its own `<const>` of `$global` renders in a caught `<try>`'s
// `@catch`, which it cannot see: patches changing the key update it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [g(true, "a"), g(true, "b"), g(true, "c")],
};
