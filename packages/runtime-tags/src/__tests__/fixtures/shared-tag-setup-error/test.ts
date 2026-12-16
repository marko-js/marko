import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{ show: true }, click, check],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

function check(document: Document) {
  assert.equal(document.querySelector("output")?.textContent, "a");
}
