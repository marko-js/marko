import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";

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

// As `patch-global-script-filled-held-await-once`, with patches landing while the document still
// streams the body: the late scope resumes with the latest values and runs its script once.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: () => [
    page("p", "1"),
    page("q", "2"),
    page("r", "3"),
    wait,
    flush,
    wait,
    effectRuns(1),
    page("s", "4"),
    wait,
    effectRuns(2),
  ],
};
