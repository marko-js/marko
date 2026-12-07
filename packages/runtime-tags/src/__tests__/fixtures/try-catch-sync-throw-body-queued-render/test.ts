import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A `<try>` body whose setup throws after it subscribed to a closure shows its `@catch`
// without running the render that subscription queued.
export const config: TestConfig = {
  steps: [{}, show, named(caughtBeforeBodyRendered)],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}

function caughtBeforeBodyRendered(document: Document) {
  assert.equal(document.querySelector("p")!.textContent, "nope");
  assert.equal(document.body.dataset.bodyRendered, undefined);
}
