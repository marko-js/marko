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

// A caught try's `@catch` marks the label changed; a later patch creates another `@catch`,
// whose `<let>` and effect start from that patch's label once, and which the next failure replaces.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { failA: true, failB: false, label: "a" },
    { failA: true, failB: false, label: "L" },
    { failA: true, failB: true, label: "M" },
    effectRuns(1),
    click,
    effectRuns(2),
    { failA: true, failB: true, label: "N" },
    effectRuns(3),
    click,
    effectRuns(4),
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
