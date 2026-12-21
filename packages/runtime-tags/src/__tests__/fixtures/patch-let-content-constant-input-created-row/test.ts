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
  for (const span of document.querySelectorAll("span")) {
    assert.equal(span.textContent, "new");
  }
}
