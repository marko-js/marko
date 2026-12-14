import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// Content a `<let>` holds in a scope, directly and in its client row: created,
// each instance takes its own `<id>`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, label: "a" },
    named(check),
    { show: true, label: "b" },
    named(check),
    { show: false, label: "c" },
    { show: true, label: "d" },
    named(check),
  ],
};

function check(document: Document) {
  const ids = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!ids.has(input.id), "duplicate " + input.id);
    ids.add(input.id);
    assert.equal(input.labels?.length, 1, "labels of " + input.id);
  }
}
