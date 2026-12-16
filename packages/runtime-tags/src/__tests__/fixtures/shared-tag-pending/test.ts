import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, check, wait],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

function check(document: Document) {
  assert.equal(document.querySelector("output")?.textContent, "a");
}
