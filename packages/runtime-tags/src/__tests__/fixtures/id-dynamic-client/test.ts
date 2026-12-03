import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";
export const config: TestConfig = {
  equivalent: false,
  // Two dynamic tags on state, then the page's own id.
  steps: [{}, named(checkIds), click, click, named(checkIds)],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

function checkIds(document: Document) {
  const seen = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!seen.has(input.id), "duplicate " + input.id);
    seen.add(input.id);
    assert.equal(input.labels?.length, 1);
  }
  assert.equal(seen.size, 3);
}
