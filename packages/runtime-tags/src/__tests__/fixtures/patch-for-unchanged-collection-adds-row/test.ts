import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_LOOP_ITEMS__: number[] | undefined;
}

const grow = () => {
  globalThis.__PATCH_LOOP_ITEMS__ = [1, 2];
};

// A `<for>` no patch changes has more items on a later render than the page shows rows:
// its entry pairs every row and ships no shell, so the patch is rejected and the URL loads.
export const config: TestConfig = {
  patches: true,
  // A client render reads its own window's global, which the steps leave unset.
  skip_csr: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_LOOP_ITEMS__ = [1];
    return [{ title: "a" }, grow, { title: "b" }];
  },
};
