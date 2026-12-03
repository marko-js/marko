import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A label a later input shows names its scope's `<id>`: in a reordered keyed
// row, in a dynamic tag's `<define>`, and in a created row's `<let>` content.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { items: [{ key: "a" }, { key: "b" }], on: true, rows: [{ id: 1 }] },
    named(check),
    {
      items: [{ key: "b" }, { key: "a" }],
      on: true,
      show: true,
      rows: [{ id: 1 }, { id: 2 }],
    },
    named(check),
  ],
};

function check(document: Document) {
  const ids = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!ids.has(input.id), "duplicate " + input.id);
    ids.add(input.id);
  }
  for (const label of document.querySelectorAll("label")) {
    assert(ids.has(label.htmlFor), "unmatched label " + label.htmlFor);
  }
}
