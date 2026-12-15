import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRunsByCaller: Record<string, number> | undefined;
}

const effectRuns = (runs: Record<string, number>) =>
  named(function assertEffectRuns(document: Document) {
    assert.deepEqual(document.defaultView!.effectRunsByCaller, runs);
  });

// One patch creates two `@catch`es whose effect reads a param, one caller passing client state
// and one a server value: each effect runs once, and the client's once more for its change.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { label: "a" },
    { label: "a", error: new Error("x") },
    effectRuns({ client: 1, server: 1 }),
    rename,
    effectRuns({ client: 2, server: 1 }),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
