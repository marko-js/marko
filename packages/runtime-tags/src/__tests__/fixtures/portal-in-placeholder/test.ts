import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [
    {},
    ({ body }: Document) => {
      assert.equal(body.dataset.nested, "pending");
      assert.ok(body.querySelector("em"));
    },
    flush,
    wait,
    ({ body }: Document) => {
      assert.equal(body.dataset.nested, undefined);
      assert.equal(body.querySelector("em, .loading-banner"), null);
      assert.equal(body.dataset.status, "ready");
    },
  ],
};
