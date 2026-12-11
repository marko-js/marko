import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// As `patch-await-state-caught-catch-closure-created-if-owner`, the owner a `<for>` row a patch
// created.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { items: [], promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      items: [{ fail: true, label: "L" }],
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      items: [{ fail: true, label: "M" }],
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    clickSettle,
    wait,
    named(function showsLatestLabel(document: Document) {
      assert.equal(document.querySelector("b")!.textContent, "M:settled");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
