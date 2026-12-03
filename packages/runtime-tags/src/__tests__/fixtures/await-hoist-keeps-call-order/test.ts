import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const inOrder = (document: Document) => {
  assert.equal(document.querySelector("pre")!.textContent, "a,Ada");
};

// The calls in an `<await>` body's text run in source order, and a destructuring
// default whose value is present calls nothing.
export const config: TestConfig = {
  skip_csr: true,
  steps: () => [{ promise: Promise.resolve({ name: "Ada" }) }, wait, inOrder],
};
