import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [
    {},
    flush,
    wait,
    (document: Document) => {
      assert.equal(document.querySelector(".ph-banner"), null);
      assert.equal(document.body.dataset.phase, "error");
    },
  ],
};
