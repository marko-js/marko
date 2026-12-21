import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } }, serializedGlobals: ["data"] },
});

// A child whose `<try>` body reads its own `<const>` of `$global` renders in a caught `<try>`'s
// `@catch`, which it cannot see: patches changing the key update it.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [g(true, "a"), g(true, "b"), g(true, "c")],
};
