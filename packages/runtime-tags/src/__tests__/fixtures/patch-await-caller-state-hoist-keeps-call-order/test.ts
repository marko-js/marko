import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const inOrder = (document: Document) => {
  assert.equal(document.querySelector("pre")!.textContent, "a,Ada");
};

// A patch build's document runs the author's code as a plain build's does
// (`await-hoist-keeps-call-order`): a compute the client may render alone stays after
// a call in an earlier hole of its flush, and a pattern's default runs only where its value
// is missing.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => [{ promise: Promise.resolve({ name: "Ada" }) }, wait, inOrder],
};
