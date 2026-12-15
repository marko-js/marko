import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function click(id: string) {
  return (document: Document) => document.getElementById(id)!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    click("on"),
    (document: Document) => {
      const el = document.getElementById("show")!;
      assert.equal(el.className, "active");
      assert.equal(el.style.color, "red");
    },
    click("show"),
    (document: Document) => {
      const el = document.getElementById("show")!;
      assert.equal(el.className, "");
      assert.equal(el.style.color, "");
    },
  ],
};
