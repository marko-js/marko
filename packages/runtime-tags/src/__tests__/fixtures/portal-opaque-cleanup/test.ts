import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("toggle")!.click();
}

function update(document: Document) {
  document.getElementById("update")!.click();
}

function checkRemoved({ body }: Document) {
  assert.equal(body.style.color, "");
  assert.equal(body.style.getPropertyValue("--x"), "");
  assert.equal(body.classList.length, 0);
}

export const config: TestConfig = {
  steps: [
    {},
    toggle,
    checkRemoved,
    toggle,
    update,
    ({ body }: Document) => assert.equal(body.style.color, "blue"),
    toggle,
    checkRemoved,
  ],
};
