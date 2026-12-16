import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushIdle, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, check, flushIdle, wait, check],
};

function click(document: Document) {
  document
    .querySelector<HTMLButtonElement>("body > button:last-of-type")!
    .click();
}

function check(document: Document) {
  assert.equal(
    document.querySelector<HTMLButtonElement>("body > button:last-of-type")!
      .textContent,
    "1",
  );
}
