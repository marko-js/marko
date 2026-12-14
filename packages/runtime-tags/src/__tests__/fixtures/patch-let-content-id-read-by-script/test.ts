import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { label: "a", rows: [{ id: 1 }] },
    named(check),
    { label: "b", rows: [{ id: 1 }, { id: 2 }] },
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
  for (const el of document.querySelectorAll("[data-self]")) {
    assert.equal(
      el.getAttribute("data-self"),
      el.id,
      "script read of " + el.id,
    );
  }
}
