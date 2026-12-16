import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  embedded: true,
  skip_csr: true,
  steps: [
    {},
    (document: Document) => {
      assert.equal(document.body.firstElementChild?.localName, "aside");
      document.getElementById("embed")!.remove();
    },
    (document: Document) => {
      assert.equal(document.querySelector("aside"), null);
    },
  ],
};
