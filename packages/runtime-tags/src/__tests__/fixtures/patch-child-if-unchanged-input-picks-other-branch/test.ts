import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_CHILD_BRANCH_SHOWN__: boolean | undefined;
}

const show = () => {
  globalThis.__PATCH_CHILD_BRANCH_SHOWN__ = true;
};

// A known child's `<if>` reads an input its caller passes from a value no patch changes,
// and picks a branch on a later render that the page does not show: the page holds no
// marker for it, so the patch is rejected and the URL loads, in both builds.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_CHILD_BRANCH_SHOWN__ = false;
    return [{ title: "a" }, show, { title: "b" }];
  },
};
