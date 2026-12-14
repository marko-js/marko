import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF } from "../../utils/resolve";

function click(id: string) {
  return (document: Document) => document.getElementById(id)!.click();
}

function check({ body }: Document) {
  assert.ok(body.classList.contains("root"));
  assert.ok(!body.classList.contains("lazy-open"));
  assert.equal(body.dataset.root, "yes");
  assert.equal(body.dataset.n, undefined);
  assert.equal(body.style.getPropertyValue("--base"), "1");
  assert.equal(body.style.getPropertyValue("--child"), "");
}

export const config: TestConfig = {
  equivalent: false,
  steps: [
    {},
    flushRAF,
    click("inc"),
    flushRAF,
    click("toggle"),
    flushRAF,
    check,
  ],
};
