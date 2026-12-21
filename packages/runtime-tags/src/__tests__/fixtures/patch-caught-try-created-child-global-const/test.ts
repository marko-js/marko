import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } }, serializedGlobals: ["data"] },
});

// A patch creates a caught `<try>`'s `@catch` rendering a child whose `<try>` body reads its own
// `<const>` of `$global`, which it cannot see: later patches changing the key update it.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [g(false, "a"), g(true, "b"), g(true, "c"), g(true, "d")],
};
