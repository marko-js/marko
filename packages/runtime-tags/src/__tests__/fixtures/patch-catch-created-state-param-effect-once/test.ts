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

// A patch creates a `@catch` whose effect reads its own `<let>` and a param its caller passes
// client state: its renders queue the effect, which takes no entry, and it runs once per change.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    {},
    { error: new Error("x") },
    effectRuns(1),
    rename,
    effectRuns(2),
    count,
    effectRuns(3),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}

function count(document: Document) {
  document.querySelector<HTMLButtonElement>("button.count")!.click();
}
