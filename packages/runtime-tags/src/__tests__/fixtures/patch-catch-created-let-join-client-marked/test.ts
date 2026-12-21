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

// The client changes a param a `@catch` joins with its own `<let>`, marking it changed; a patch
// then creates the `@catch`, whose effect runs once with the client's value, and again for its
// next change.
export const config: TestConfig = {
  skip_same_input: true, // Remounting the catch would run its effects again.
  patches: true,
  steps: [
    {},
    rename,
    { error: new Error("x") },
    effectRuns(1),
    rename,
    effectRuns(2),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
