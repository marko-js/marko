import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  steps: [{ show: true }, toggle, check, toggle, check],
};
function toggle(d: Document) {
  d.querySelector("button")!.click();
}
function check(d: Document) {
  assert.equal(d.body.className, "active");
}
