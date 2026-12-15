import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("go")!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    toggle,
    (document: Document) => {
      for (const tag of ["section", "aside", ".next"]) {
        const [first, second] = document.querySelectorAll(tag);
        const attr = tag === ".next" ? "data-to" : "data-on";
        assert.ok(first.firstElementChild);
        assert.ok(first.hasAttribute(attr));
        assert.equal(second.hasAttribute(attr), false);
      }
    },
    toggle,
    (document: Document) => {
      assert.equal(document.querySelector("[data-on]"), null);
      assert.equal(document.querySelector("[data-to]")!.id, "a");
    },
  ],
};
