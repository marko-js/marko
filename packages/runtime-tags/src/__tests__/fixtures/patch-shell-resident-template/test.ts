import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  steps: [
    { which: true, label: "a" },
    { which: false, label: "b" },
    { which: false, label: "c" },
    (document: Document) =>
      document.querySelector<HTMLButtonElement>("button")!.click(),
    named(assertChosenTagShown),
  ],
};

function assertChosenTagShown(document: Document) {
  assert.equal(document.querySelectorAll("i").length, 2);
}
