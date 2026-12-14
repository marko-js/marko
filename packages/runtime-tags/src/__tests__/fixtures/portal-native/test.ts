import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function clickGo(d: Document) {
  d.getElementById("go")!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    (d: Document) => d.getElementById("activate")!.click(),
    clickGo,
    (d: Document) => {
      const a = d.getElementById("a")!;
      assert.deepEqual(
        [a.className, a.style.getPropertyValue("--x")],
        ["dark extra", "1"],
      );
    },
  ],
};
