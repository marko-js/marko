import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_BRANCH_SHOWN__: boolean | undefined;
}

const show = () => {
  globalThis.__PATCH_BRANCH_SHOWN__ = true;
};

// An `<if>` no patch changes picks a branch on a later render that the page does not show: its
// entry pairs that branch and ships no shell, so the patch is rejected and the URL loads.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_BRANCH_SHOWN__ = false;
    return [{ title: "a" }, show, { title: "b" }];
  },
};
