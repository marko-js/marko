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

// A patch creates a `@catch` with rows whose effect reads the row's item and the error: each
// row's own render queues the effect, which runs once per row.
export const config: TestConfig = {
  skip_same_input: true, // Remounting the catch would run its effects again.
  patches: true,
  steps: [{}, { error: new Error("x") }, effectRuns(2)],
};
