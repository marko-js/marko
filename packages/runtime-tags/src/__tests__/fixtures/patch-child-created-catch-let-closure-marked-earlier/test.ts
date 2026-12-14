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

// In a child, a caught try's `@catch` marks its label param changed; a later patch creates an
// `<if>` holding a caught try, whose `@catch`'s `<let>` and effect start from its label once.
export const config: TestConfig = {
  patches: true,
  steps: [
    { failA: true, failB: true, show: false, label: "a" },
    { failA: true, failB: true, show: false, label: "L" },
    { failA: true, failB: true, show: true, label: "M" },
    effectRuns(1),
    click,
    effectRuns(2),
    { failA: true, failB: true, show: true, label: "N" },
    effectRuns(2),
    click,
    effectRuns(3),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}
