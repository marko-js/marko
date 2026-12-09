import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_TRY_THROW_SHOWN__: boolean | undefined;
}

const show = () => {
  globalThis.__PATCH_TRY_THROW_SHOWN__ = true;
};

// A branch a patch creates throws from client state, which reaches its `@catch`; then the patch shows
// a branch in a second `<try>` the page holds no marker for, a protocol error: it still rejects.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_TRY_THROW_SHOWN__ = false;
    return [{ show: false, title: "a" }, show, { show: true, title: "b" }];
  },
};
