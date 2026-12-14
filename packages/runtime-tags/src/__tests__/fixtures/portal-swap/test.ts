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
      assert.equal(d.getElementById("a")!.dataset.mode, "second");
      assert.equal(d.getElementById("b")!.dataset.mode, "first");
    },
  ],
};
