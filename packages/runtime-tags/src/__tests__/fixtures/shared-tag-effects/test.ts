import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";
export const config: TestConfig = {
  equivalent: false,
  steps: [
    {},
    flush,
    wait,
    (d: Document) => assert.equal(d.querySelectorAll("b")[1].textContent, "1"),
  ],
};
