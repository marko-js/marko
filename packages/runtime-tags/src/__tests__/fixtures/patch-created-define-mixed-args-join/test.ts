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

// A `<define>` body some calls pass params state and some server values: in a scope a patch
// creates, the join runs once on each instance, by its params where the call passes each state.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    { error: "x" },
    effectRuns(3),
    { error: "y" },
    effectRuns(5),
    click,
    effectRuns(7),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}
