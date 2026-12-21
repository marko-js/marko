import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const page = (brand: string, label: string) => ({
  label,
  $global: { user: { name: brand }, serializedGlobals: ["user"] },
});
const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// A branch text and script each reading a `$global` member and an input: a patch changing both
// renders the text and runs the script once, as one changing either does.
export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: [
    page("a", "1"),
    page("b", "2"),
    page("c", "2"),
    page("c", "3"),
    effectRuns(4),
  ],
};
