import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [
    {},
    (document: Document) => {
      const a = document.getElementById("a")!;
      assert.equal(a.textContent, "modal");
      assert.ok(a.classList.contains("taken"));
      a.click();
      document.getElementById("first")!.click();
    },
    (document: Document) => {
      assert.equal(document.getElementById("a")!.dataset.hit, "yes");
      assert.equal(document.getElementById("first")!.dataset.hit, "yes");
      document.getElementById("go")!.click();
    },
    (document: Document) => {
      const a = document.getElementById("a")!;
      assert.equal(a.textContent, "");
      assert.ok(!a.classList.contains("taken"));
    },
  ],
};
