import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";
export const config: TestConfig = {
  skip_csr: true,
  steps: [
    {},
    (d: Document) =>
      assert.equal(d.getElementById("early")!.className, "early"),
    flush,
    flush,
    flush,
    wait,
    (d: Document) =>
      assert.equal(d.getElementById("footer")!.className, "done"),
  ],
};
