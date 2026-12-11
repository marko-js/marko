import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// Nested bodies in a caught `@catch` read the label a later patch changed: the outer as it
// renders, the inner as it does later.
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
    named(function outerShowsLatestLabel(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "M:settled");
    }),
    clickSettle2,
    wait,
    named(function innerShowsLatestLabel(document: Document) {
      assert.equal(document.querySelector("b")!.textContent, "M:inner");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
function clickSettle2(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle2")!.click();
}
