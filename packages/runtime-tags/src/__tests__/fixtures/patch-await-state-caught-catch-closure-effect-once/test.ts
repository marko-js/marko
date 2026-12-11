import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

// A caught `@catch`'s body renders as its value settles, with no later change: its effect runs
// once.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      fail: true,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    clickSettle,
    wait,
    named(function effectRunsOnce(document: Document) {
      assert.equal(document.querySelector("b")!.textContent, "L:settled");
      assert.equal(document.defaultView!.effectRuns, 1);
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
