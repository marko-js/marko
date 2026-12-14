import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("go")!.click();
}

function check(className: string) {
  return (document: Document) => {
    const el = document.getElementById("a")!;
    assert.equal(el.dataset.mode, "extra");
    assert.equal(el.className, className);
    assert.equal(el.style.getPropertyValue("--x"), "1");
  };
}

export const config: TestConfig = {
  steps: [{}, toggle, check("extra"), toggle, check("light extra")],
};
