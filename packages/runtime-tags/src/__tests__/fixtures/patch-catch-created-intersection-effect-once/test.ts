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

// A patch creates a `@catch` whose effect reads a `<const>` over its error and a param its
// caller passes client state: the effect runs once, once more for the client's change, and
// not for a later patch, since a caught try keeps its `@catch`.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    { error: new Error("x") },
    effectRuns(1),
    rename,
    effectRuns(2),
    { error: new Error("y") },
    effectRuns(2),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
