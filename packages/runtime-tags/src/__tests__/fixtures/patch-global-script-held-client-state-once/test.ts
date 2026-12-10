import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const page = (brand: string, value: number) => ({
  promise: resolveAfter(value),
  $global: { brand, serializedGlobals: ["brand"] },
});
const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// An `<await>` body script reading a `$global` key and client state, clicked while each patch's
// promise is pending: the held renders run together as it settles, and it runs once per patch.
export const config: TestConfig = {
  patches: true,
  // The clicks leave state on the page a fresh render lacks.
  skip_fresh_render: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: () => [
    page("a", 1),
    wait,
    navigate(() => page("b", 2), click),
    wait,
    navigate(() => page("c", 3), click),
    wait,
    effectRuns(3),
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
