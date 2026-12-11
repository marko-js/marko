import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

// A body a patch held renders, then a later patch's `@catch` body renders the label that patch
// changed: each effect runs once.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { failA: false, failB: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      failA: true,
      failB: false,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    clickSettleA,
    wait,
    navigate(() => ({
      failA: true,
      failB: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    clickSettleB,
    wait,
    named(function laterBodyEffectRunsOnce(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "M:a");
      assert.equal(document.querySelector("b")!.textContent, "M:b");
      assert.equal(document.defaultView!.effectRuns, 1);
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettleA(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle-a")!.click();
}
function clickSettleB(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle-b")!.click();
}
