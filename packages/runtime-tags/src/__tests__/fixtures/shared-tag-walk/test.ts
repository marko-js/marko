import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, flush, flush, flush, wait, click, check],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

function check(document: Document) {
  assert.equal(document.querySelector("output")?.textContent, "a");
}
