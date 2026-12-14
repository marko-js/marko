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

// A caught try's `@catch` marks the label changed; a later patch adds a row holding a caught try,
// whose `@catch`'s `<let>` and effect start from that patch's label once.
export const config: TestConfig = {
  patches: true,
  steps: [
    { failA: true, ids: [1], label: "a" },
    { failA: true, ids: [1], label: "L" },
    { failA: true, ids: [1, 2], label: "M" },
    effectRuns(1),
    click,
    effectRuns(2),
    { failA: true, ids: [1, 2], label: "N" },
    effectRuns(2),
    click,
    effectRuns(3),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}
