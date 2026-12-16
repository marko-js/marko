import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { destroy } from "../../utils/resolve";

export const config: TestConfig = {
  skip_ssr: true,
  skip_optimize: true,
  steps: [{}, toggle, toggle, checkLive, destroy, checkRemoved],
};

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

function checkLive(document: Document) {
  assert.ok(document.querySelector("aside"));
}

function checkRemoved(document: Document) {
  assert.equal(document.querySelector("aside"), null);
}
