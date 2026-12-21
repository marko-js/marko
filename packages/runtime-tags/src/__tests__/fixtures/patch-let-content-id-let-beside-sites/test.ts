import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const clear = (d: Document) =>
  d.querySelectorAll<HTMLButtonElement>("button")[1]?.click();

// Sites a flush creates render content beside a child's `<let>` that renders it:
// each mints its own id.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a" },
    named(check),
    { show: true, label: "b" },
    named(check),
    { show: true, label: "c" },
    named(check),
    clear,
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
