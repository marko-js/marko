import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";
import { neverInserted, watchInserts } from "../../utils/watch-document";

// A nested `@placeholder` throws ahead of the outer `<try>`'s `<await>`, all client-created:
// the outer `@catch` shows, and the outer `@placeholder` never enters the document.
export const config: TestConfig = {
  steps: [
    {},
    watchInserts,
    show,
    flushRAF,
    neverInserted("i"),
    named(outerCaught),
    wait,
    wait,
    named(outerCaught),
  ],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}

function outerCaught(document: Document) {
  assert.equal(document.querySelector("b")!.textContent, "inner placeholder");
  assert.equal(document.querySelector("i, u, span, div"), null);
}
