import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("go")!.click();
}

function check(open: boolean) {
  return (document: Document) => {
    const { body } = document;
    assert.equal(body.dataset.mode, open ? "first" : "second");
    assert.equal(body.style.getPropertyValue("--flag"), open ? "1" : "2");
    assert.ok(body.classList.contains("active"));
    const target = document.getElementById("target")!;
    assert.equal(target.className, "enabled");
    assert.equal(target.style.getPropertyValue("--mode"), open ? "on" : "off");
  };
}

export const config: TestConfig = {
  steps: [{}, toggle, check(true), toggle, check(false)],
};
