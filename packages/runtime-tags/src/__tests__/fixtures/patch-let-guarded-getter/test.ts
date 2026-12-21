import type { TestConfig } from "../../main.test";

// The page skips a getter that throws, so what a patch would send of each `<let>` is read
// only in a patch, which then fails. A browser's own render reads every member first.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  skip_csr: true,
  steps: [{ name: "Ann" }, { name: "Ben" }],
};
