import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { wait, flush } from "../../utils/resolve";
function clickGo(d: Document) {
  d.getElementById("go")!.click();
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [
    {},
    clickGo,
    (d: Document) => d.getElementById("two")!.click(),
    (d: Document) => assert.equal(d.body.dataset.mode, "other"),
    flush,
    wait,
    (d: Document) => assert.equal(d.body.dataset.mode, "other"),
  ],
};
