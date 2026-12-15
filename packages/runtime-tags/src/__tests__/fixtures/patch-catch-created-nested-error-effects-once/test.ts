import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRunsByShape: Record<string, number> | undefined;
}

const effectRuns = (runs: Record<string, number>) =>
  named(function assertEffectRuns(document: Document) {
    assert.deepEqual(document.defaultView!.effectRunsByShape, runs);
  });

const once = { if: 1, 1: 1, 2: 1, "1:x": 1, "2:x": 1, content: 1 };

// A patch creates a `@catch` whose `<if>`, rows and content read a `<const>` over its error:
// their shells mount their effects, but each row's render the one reading its item beside it.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    {},
    { error: new Error("x") },
    effectRuns(once),
    rename,
    { error: new Error("y") },
    effectRuns({ ...once, if: 2, 1: 2, 2: 2, "1:y": 1, "2:y": 1, content: 2 }),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
