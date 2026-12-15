import type { TestConfig } from "../../main.test";

const g = (fail: boolean, label: string) => ({ filters: { fail, label } });

// A caught `<try>`'s `@catch` reads a `<const>` of an input: patches changing it update the
// `@catch`, as `patch-caught-try-global-const` does for `$global`.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [g(true, "a"), g(true, "b"), g(true, "c")],
};
