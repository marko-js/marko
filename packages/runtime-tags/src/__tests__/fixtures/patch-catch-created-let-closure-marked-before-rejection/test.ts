import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// A caught try's `@catch` marks the label changed, a client throw rejects the next patch and the
// page stays: the patch after it creates a `@catch`, whose `<let>` and effect start once.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => [
    { failA: true, failB: false, fail: false, label: "a" },
    { failA: true, failB: false, fail: false, label: "L" },
    { failA: true, failB: false, fail: true, label: "X" },
    { failA: true, failB: true, fail: false, label: "M" },
    effectRuns(1),
    click,
    effectRuns(2),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}
