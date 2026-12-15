import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });
// A patch creates a `@catch` with an `<await>` whose body's effect reads a param its caller
// passes client state: the effect runs once, and once more for the client's change.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    {},
    { error: new Error("x") },
    wait,
    effectRuns(1),
    rename,
    effectRuns(2),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
