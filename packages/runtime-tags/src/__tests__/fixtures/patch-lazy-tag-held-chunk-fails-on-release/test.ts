import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { lastResponse } from "../../utils/patch-response";
import { named, release } from "../../utils/resolve";

// A click fails to load the badge. The patch waiting on the child stays queued
// until release, when linking that child to the missing badge rejects it.
export const config: TestConfig = {
  // Only debug logs the load failures.
  skip_parity: true,
  patches: true,
  expect_rejection: true,
  hold_load: ["child.mjs"],
  reject_load: ["badge.mjs"],
  steps: [{ label: "a" }, { label: "b" }, click, named(assertWaiting), release],
};

function click(document: Document) {
  document.body.click();
}

function assertWaiting(document: Document) {
  // Only the patched page has a pending response.
  if ("patch" in document.defaultView!) assert.ok(lastResponse(document)[0]);
}
