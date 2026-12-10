import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns || 0, count);
  });

// A child a patch creates joins two inputs its caller passes state: they run the join once.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    { error: "x" },
    effectRuns(1),
    { error: "y" },
    effectRuns(1),
    click,
    effectRuns(2),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}
