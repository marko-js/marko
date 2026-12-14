import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// The page's own client rows render content a `<let>` holds in a client `<try>`:
// each instance keeps its `<id>`, and a patch writes only the values it reads.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, named(check), { label: "b" }, named(check)],
};

function check(document: Document) {
  const ids = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!ids.has(input.id), "duplicate " + input.id);
    ids.add(input.id);
    assert.equal(input.labels?.length, 1, "labels of " + input.id);
  }
}
