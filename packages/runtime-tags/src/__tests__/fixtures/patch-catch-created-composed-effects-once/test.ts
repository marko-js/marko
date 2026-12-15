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

// A patch creates a `@catch` composing a child's rows (reading the error and a param its caller
// passes client state), a `<define>` declared outside it and content: each effect runs once, once
// more for the client's change where it reads it, and once per remount.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    {},
    { error: "x" },
    effectRuns({ row1: 1, row2: 1, define: 1, content: 1 }),
    rename,
    effectRuns({ row1: 2, row2: 2, define: 1, content: 2 }),
    { error: "y" },
    effectRuns({ row1: 3, row2: 3, define: 2, content: 3 }),
    rename,
    effectRuns({ row1: 4, row2: 4, define: 2, content: 4 }),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
