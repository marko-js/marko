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
    (d: Document) => assert.equal(d.body.classList.contains("busy"), false),
    flush,
    wait,
    (d: Document) => {
      assert.equal(d.body.dataset.mode, undefined);
      assert.equal(d.getElementById("late"), null);
      assert.equal(d.body.dataset.error, undefined);
      assert.equal(d.getElementById("failure"), null);
      assert.equal(d.body.classList.contains("failed"), false);
      assert.equal(d.querySelector("em"), null);
    },
  ],
};
