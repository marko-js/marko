import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, resolveAfter, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const page = (brand: string, label: string) => ({
  label,
  promise: resolveAfter(1),
  $global: { brand, serializedGlobals: ["brand"] },
});
const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// As `patch-global-script-filled-closure-walk-once`, beside a text reading the key, with each
// patch's promise pending: the client holds the body's renders until it settles; it runs once.
export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: () => [
    page("a", "1"),
    wait,
    page("b", "2"),
    wait,
    page("c", "2"),
    wait,
    page("c", "3"),
    wait,
    effectRuns(4),
  ],
};
