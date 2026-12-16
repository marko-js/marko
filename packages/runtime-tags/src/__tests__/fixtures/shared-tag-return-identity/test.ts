import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [
    {},
    (document: Document) => {
      document.querySelector("button")!.click();
    },
    (document: Document) => {
      assert.equal(document.querySelector("output")!.textContent, "same");
    },
  ],
};
