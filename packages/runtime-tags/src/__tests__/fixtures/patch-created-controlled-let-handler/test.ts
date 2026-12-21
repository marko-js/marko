import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    increment,
    named(check),
    increment,
    named(check),
  ],
};

function increment(document: Document) {
  document.querySelector("button")!.click();
}

function check(document: Document) {
  assert.equal(document.querySelector("output")!.textContent, "2");
  assert.equal(document.querySelector("button")!.textContent, "2");
}
