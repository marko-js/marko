import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The first row's value changes while its mount waits. Only that row
// survives, and its script runs once with the latest value.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, rows: [], promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, rows: [], promise: Promise.resolve("SECRET_first") },
    wait,
    { show: true, rows: ["a", "b"], promise: Promise.resolve("SECRET_second") },
    wait,
    { show: true, rows: ["b"], promise: Promise.resolve("SECRET_third") },
    wait,
    clickSettle,
    wait,
    (document: Document) =>
      assert.equal(document.querySelector("output")!.textContent, "b"),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
