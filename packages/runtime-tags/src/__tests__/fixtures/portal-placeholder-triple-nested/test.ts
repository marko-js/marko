import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [
    {},
    flush,
    flush,
    flush,
    wait,
    ({ body }: Document) => assert.equal(body.dataset.mode, "done"),
  ],
};
