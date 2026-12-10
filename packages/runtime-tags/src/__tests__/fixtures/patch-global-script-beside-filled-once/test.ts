import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const page = (brand: string, label: string) => ({
  label,
  $global: { brand, serializedGlobals: ["brand"] },
});
const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// A script reading a `<const>` of a `$global` key beside one reading an input, in one branch:
// each runs once per patch that changes what it reads.
export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: [
    page("a", "1"),
    page("b", "2"),
    page("c", "2"),
    page("c", "3"),
    effectRuns(7),
  ],
};
