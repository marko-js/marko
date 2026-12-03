import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// Content holding an `<id>` renders through tags that forward it by body,
// `content=` and `<define>`, through a template a name holds, and once created.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ show: false }, named(check), { show: true }, named(check)],
};

function check(document: Document) {
  const ids = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!ids.has(input.id), "duplicate " + input.id);
    ids.add(input.id);
    assert.equal(input.labels?.length, 1, "labels of " + input.id);
  }
}
