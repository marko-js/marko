import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_TAG_NAME__: string | undefined;
}

const unname = () => {
  globalThis.__PATCH_TAG_NAME__ = undefined;
};

// A dynamic tag no patch changes has a native name on the page's render and none on a
// later render: its entry writes the body's text into the page's element scope, which
// holds no such node. Debug rejects the patch and the URL loads; optimize writes the
// text where the element is and shows the page's text.
export const config: TestConfig = {
  patches: true,
  // A client render reads its own window's global, which the steps leave unset.
  skip_csr: true,
  expect_rejection: true,
  skip_optimize: true,
  steps: () => {
    globalThis.__PATCH_TAG_NAME__ = "b";
    return [{ title: "a" }, unname, { title: "b" }];
  },
};
