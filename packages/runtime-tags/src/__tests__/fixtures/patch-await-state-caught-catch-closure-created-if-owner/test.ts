import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// An `<if>` branch a patch created owns the value a caught `@catch`'s body reads; the next patch
// changes it before the body renders.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      show: true,
      fail: true,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      show: true,
      fail: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    clickSettle,
    wait,
    named(function showsLatestLabel(document: Document) {
      assert.equal(document.querySelector("b")!.textContent, "M!:settled");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
