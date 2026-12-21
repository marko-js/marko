import type { TestConfig } from "../../main.test";

declare global {
  var __PATCH_TAG_NAME__: string | undefined;
}

const name = () => {
  globalThis.__PATCH_TAG_NAME__ = "b";
};

// A dynamic tag no patch changes has no name on the page's render and a native one on a
// later render: its entry pairs the page's body as the element's, under a node the page
// does not hold, so the patch is rejected and the URL loads, in both builds.
export const config: TestConfig = {
  patches: true,
  // A client render reads its own window's global, which the steps leave unset.
  skip_csr: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_TAG_NAME__ = undefined;
    return [{ title: "a" }, name, { title: "b" }];
  },
};
