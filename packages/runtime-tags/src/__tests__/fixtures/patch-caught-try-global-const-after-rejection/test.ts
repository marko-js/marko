import type { TestConfig } from "../../main.test";

const g = (label: string, reject?: boolean) => ({
  $global: { data: { filters: { fail: true, label, reject } } },
});

// A caught `<try>`'s `@catch` reads a `<const>` of `$global`. A client throw rejects a patch and the
// page stays: the next patches changing the key update the `@catch`.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: [g("a"), g("b", true), g("c"), g("d")],
};
