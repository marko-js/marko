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

// A patch creates a `@catch` whose effect reads its error and `$global`: it runs once, and once
// more where a later patch changes `$global`, which, unlike the error, the patch writes in place.
export const config: TestConfig = {
  patches: true,
  steps: [
    { $global: globals("g1") },
    { error: "x", $global: globals("g1") },
    effectRuns(1),
    { error: "x", $global: globals("g2") },
    effectRuns(2),
  ],
};

function globals(label: string) {
  return { label, serializedGlobals: ["label"] };
}
