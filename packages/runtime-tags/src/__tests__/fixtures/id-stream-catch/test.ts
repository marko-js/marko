import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, rejectAfter, wait } from "../../utils/resolve";
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { promise: rejectAfter(new Error("initial")) },
    wait,
    named(checkIds),
    { promise: Promise.resolve([{ key: "a" }]) },
    wait,
    named(checkIds),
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
