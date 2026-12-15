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

// Each new catch runs the effect once with the current error and global value.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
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
