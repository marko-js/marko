import type { TestConfig } from "../../main.test";

// A `@catch` a patch creates throws from client state its `<let>` renders, with no outer
// `<try>` to catch it: the patch rejects and the URL loads, as a client render throws.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: [{}, { fail: true }],
};
