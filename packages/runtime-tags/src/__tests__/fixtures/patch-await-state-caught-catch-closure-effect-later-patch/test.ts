import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A later patch changes what a caught `@catch`'s body effect reads before the body renders: it
// renders from it and the effect runs once, as a client render's does.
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
    navigate(() => ({
      fail: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    clickSettle,
    wait,
    named(function showsLatestLabel(document: Document) {
      assert.equal(document.querySelector("b")!.textContent, "M:settled");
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
