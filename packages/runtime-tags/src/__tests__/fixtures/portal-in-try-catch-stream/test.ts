import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [
    {},
    flush,
    ({ body }: Document) => {
      assert.equal(body.dataset.outer, "pending");
      assert.ok(body.querySelector("em"));
    },
    flush,
    wait,
    ({ body }: Document) => {
      assert.equal(body.dataset.outer, undefined);
      assert.equal(body.querySelector("em"), null);
      assert.equal(body.dataset.state, "error");
    },
  ],
};
