import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushIdle, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, check, flushIdle, wait, check],
};

function click(document: Document) {
  const buttons = document.querySelectorAll("button");
  buttons[buttons.length - 1].click();
}

function check(document: Document) {
  const buttons = document.querySelectorAll("button");
  assert.equal(buttons[buttons.length - 1].textContent, "1");
}
