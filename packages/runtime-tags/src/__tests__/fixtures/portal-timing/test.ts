import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";
export const config: TestConfig = {
  steps: [
    {},
    flush,
    wait,
    (d: Document) =>
      assert.equal(d.getElementById("footer")!.className, "extra"),
  ],
  equivalent: false,
};
