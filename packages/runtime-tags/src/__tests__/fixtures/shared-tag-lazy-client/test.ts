import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushIdle, flushVisible, wait } from "../../utils/resolve";
export const config: TestConfig = {
  equivalent: false,
  steps: [
    {},
    (d: Document) => d.getElementById("open")!.click(),
    flushIdle,
    wait,
    (d: Document) =>
      d.querySelector<HTMLButtonElement>("section button")!.click(),
    flushVisible,
    wait,
    (d: Document) =>
      assert.equal(d.querySelectorAll("button")[2].textContent, "1"),
  ],
};
