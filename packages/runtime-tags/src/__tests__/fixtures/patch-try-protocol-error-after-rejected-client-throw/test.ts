import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_TRY_LATER_SHOWN__: boolean | undefined;
}

const show = () => {
  globalThis.__PATCH_TRY_LATER_SHOWN__ = true;
};

// A client throw under no `<try>` rejects its patch; on a page that stays, a later patch's
// protocol error inside a `<try>` still rejects instead of showing that `<try>`'s `@catch`.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejections' reasons, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_TRY_LATER_SHOWN__ = false;
    return [
      { show: false, title: "a" },
      { show: true, title: "b" },
      show,
      { show: false, title: "c" },
    ];
  },
};
