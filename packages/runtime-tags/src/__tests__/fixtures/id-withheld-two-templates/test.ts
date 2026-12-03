import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A child's `<let>`s hold content from two templates, its caller's and content
// passed from further up, in a row that input adds.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { rows: [{ id: 1 }] },
    named(check),
    { rows: [{ id: 1 }, { id: 2 }] },
    named(check),
  ],
};

function check(document: Document) {
  const ids = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!ids.has(input.id), "duplicate id: " + input.id);
    ids.add(input.id);
    assert.equal(input.labels?.length, 1, "labels of " + input.id);
  }
}
