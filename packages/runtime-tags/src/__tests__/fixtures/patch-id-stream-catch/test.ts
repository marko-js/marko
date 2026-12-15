import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, rejectAfter, wait } from "../../utils/resolve";
// Ids in a document's `@catch` stay unique and linked; a successful patch restores the body.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  equivalent: false,
  steps: () => [
    { promise: rejectAfter(new Error("initial")) },
    wait,
    named(checkIds),
    { promise: Promise.resolve([{ key: "a" }]) },
  ],
};
function checkIds(document: Document) {
  const seen = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!seen.has(input.id));
    seen.add(input.id);
    assert.equal(input.labels?.length, 1);
    assert(document.getElementById(input.getAttribute("aria-describedby")!));
  }
  assert(seen.size > 0);
}
