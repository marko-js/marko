import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

declare global {
  var __PATCH_AWAIT_BRANCH_SHOWN__: boolean | undefined;
}

const show = () => {
  globalThis.__PATCH_AWAIT_BRANCH_SHOWN__ = true;
};

// An `<if>` no patch changes, in the body of an `<await>` no patch changes, picks a branch
// on a later render that the page does not show: the page holds no marker for it, so the
// patch is rejected and the URL loads, in both builds.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_AWAIT_BRANCH_SHOWN__ = false;
    return [{ title: "a" }, wait, flush, show, { title: "b" }, wait, flush];
  },
};
