import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_LOOP_KEYS__: number[] | undefined;
}

const replace = () => {
  globalThis.__PATCH_LOOP_KEYS__ = [1, 3];
};

// A keyed `<for>` no patch changes has a key on a later render that the page shows no row
// for: its entry pairs every row and ships no shell, so the patch is rejected and the URL loads.
export const config: TestConfig = {
  patches: true,
  // A client render reads its own window's global, which the steps leave unset.
  skip_csr: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_LOOP_KEYS__ = [1, 2];
    return [{ title: "a" }, replace, { title: "b" }];
  },
};
