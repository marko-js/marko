import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_TAG_NAME__: string | undefined;
}

const rename = () => {
  globalThis.__PATCH_TAG_NAME__ = "i";
};

// A native dynamic tag no patch changes has another name on a later render: its entry pairs
// the page's element. Debug names the element by its tag, so it rejects the patch and the URL
// loads; optimize cannot tell the elements apart and writes into the page's.
export const config: TestConfig = {
  patches: true,
  // A client render reads its own window's global, which the steps leave unset.
  skip_csr: true,
  expect_rejection: true,
  skip_optimize: true,
  steps: () => {
    globalThis.__PATCH_TAG_NAME__ = "b";
    return [{ title: "a" }, rename, { title: "b" }];
  },
};
