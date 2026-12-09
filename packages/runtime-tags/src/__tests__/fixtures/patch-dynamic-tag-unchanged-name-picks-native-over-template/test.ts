import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_TAG_NATIVE__: boolean | undefined;
}

const native = () => {
  globalThis.__PATCH_TAG_NATIVE__ = true;
};

// A dynamic tag no patch changes renders a template on the page's render and a native
// tag on a later render: its entry pairs the body as the element's, under a node the
// template's scope does not hold. Debug rejects the patch and the URL loads; optimize
// keys every native tag's element alike, finds the template's content there and writes
// the body into it, showing `<div>b</div>` where the server rendered `<b>b</b>`.
export const config: TestConfig = {
  patches: true,
  // A client render reads its own window's global, which the steps leave unset.
  skip_csr: true,
  expect_rejection: true,
  skip_optimize: true,
  steps: () => {
    globalThis.__PATCH_TAG_NATIVE__ = false;
    return [{ title: "a" }, native, { title: "b" }];
  },
};
