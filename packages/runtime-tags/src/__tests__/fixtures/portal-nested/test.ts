import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("go")!.click();
}

function check(document: Document) {
  assert.equal(document.querySelectorAll("em")[1].textContent, "two");
  assert.equal(document.getElementById("a")!.textContent, "onetwothree");
}

export const config: TestConfig = {
  steps: [{}, check, toggle, toggle, check],
};
