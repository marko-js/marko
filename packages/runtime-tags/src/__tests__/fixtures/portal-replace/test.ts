import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function clickGo(d: Document) {
  d.getElementById("go")!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    clickGo,
    (d: Document) => {
      assert.equal(d.body.dataset.mode, "closed");
      assert.ok(d.body.classList.contains("foo"));
    },
  ],
};
