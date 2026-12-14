import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A created scope's two client rows await a ready value around content a `<let>` holds:
// each row's `<id>` renders apart.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a" },
    named(check),
    { show: true, label: "b" },
    named(check),
    { show: true, label: "c" },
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
