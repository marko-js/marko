import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";
import { neverInserted, watchInserts } from "../../utils/watch-document";

// A `@catch` whose setup throws never enters the document, as an `<if>` branch whose setup
// throws does not: the outer `@catch` replaces the `<try>` around it.
export const config: TestConfig = {
  steps: [{}, watchInserts, fail, neverInserted("i"), named(outerCaught)],
};

function fail(document: Document) {
  document.querySelector("button")!.click();
}

function outerCaught(document: Document) {
  assert.equal(document.querySelector("b")!.textContent, "catch");
  assert.equal(document.querySelector("p, i"), null);
}
