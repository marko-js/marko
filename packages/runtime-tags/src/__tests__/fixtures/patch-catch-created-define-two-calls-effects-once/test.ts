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

// A patch creates a `@catch` calling a `<define>` with its error and with a constant: no caller
// passes the body client state, and its effect and its rows' run once per call.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    {},
    { error: new Error("x") },
    effectRuns({ "x: x": 1, "k: x": 1, x1: 1, x2: 1, k1: 1, k2: 1 }),
  ],
};
