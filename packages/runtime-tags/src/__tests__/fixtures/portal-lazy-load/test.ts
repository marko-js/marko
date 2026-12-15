import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, wait } from "../../utils/resolve";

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
    wait,
    click("inc"),
    flushRAF,
    (document: Document) => {
      const { dataset } = document.getElementById("slot")!;
      assert.equal(dataset.page, "2");
      assert.equal(dataset.child, "2");
      assert.equal(document.documentElement.dataset.lazy, "yes");
    },
    click("toggle"),
    flushRAF,
    check,
    (document: Document) => {
      const { dataset } = document.getElementById("slot")!;
      assert.equal(dataset.page, "2");
      assert.equal(dataset.child, undefined);
      assert.equal(document.documentElement.dataset.lazy, undefined);
    },
  ],
};
