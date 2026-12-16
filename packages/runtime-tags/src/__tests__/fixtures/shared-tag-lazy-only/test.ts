import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushIdle, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  embedded: true,
  steps: [{}, flushIdle, wait, click, check],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

function check(document: Document) {
  assert.equal(document.querySelector("button")!.textContent, "1");
}
