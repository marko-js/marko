import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

// A client throw rejects the next patch and the page stays; the patch after it changes the label:
// the caught `@catch`'s body shows it once, effect once.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => [
    { reject: false, fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      reject: false,
      fail: true,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      reject: true,
      fail: true,
      label: "X",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    navigate(() => ({
      reject: false,
      fail: true,
      label: "M",
      promise: Promise.resolve("SECRET_d"),
    })),
    wait,
    clickSettle,
    wait,
    named(function showsLatestLabelOnce(document: Document) {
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
