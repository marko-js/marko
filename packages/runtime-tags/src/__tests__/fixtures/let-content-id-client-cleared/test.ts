import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const clear = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")!.click();

// A click clears the content a row's `<let>` holds: a later input leaves that
// row cleared, and the row it adds takes its own ids.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { label: "a", rows: [{ id: 1 }] },
    named(check),
    clear,
    { label: "b", rows: [{ id: 1 }, { id: 2 }] },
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
