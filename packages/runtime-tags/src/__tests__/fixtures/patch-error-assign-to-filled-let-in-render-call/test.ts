import type { TestConfig } from "../../main.test";

// A function the client calls while a branch a patch created first renders assigns its
// filled controlled `<let>`: debug builds throw as for any write while rendering, which
// rejects the patch.
export const config: TestConfig = {
  patches: true,
  skip_optimize: true,
  expect_rejection: true,
  steps: [{ show: false }, { show: true }],
};
