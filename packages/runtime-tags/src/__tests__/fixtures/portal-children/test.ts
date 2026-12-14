import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function clickGo(d: Document) {
  d.getElementById("go")!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    clickGo,
    (d: Document) =>
      assert.equal(d.querySelector("#a span")?.textContent, "extra"),
    (d: Document) =>
      assert.equal(d.getElementById("list")!.textContent, "after"),
    clickGo,
    (d: Document) =>
      assert.equal(d.getElementById("a")!.textContent, "insideextra"),
    (d: Document) =>
      assert.equal(d.getElementById("list")!.textContent, "12after"),
  ],
};
