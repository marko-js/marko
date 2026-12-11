import type { TestConfig } from "../../main.test";

// As `patch-error-assign-to-filled-let-in-render-call`, with a plain `<let>`: a write while a
// created branch first renders throws in debug builds after its fill too, which rejects the patch.
export const config: TestConfig = {
  patches: true,
  skip_optimize: true,
  expect_rejection: true,
  steps: [{ show: false }, { show: true }],
};
