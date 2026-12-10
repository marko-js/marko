import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const clear = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")!.click();

// A live row's client cleared the content its `<let>` holds: the next patch leaves
// that row alone, and the row it adds takes its own ids.
export const config: TestConfig = {
  patches: true,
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
