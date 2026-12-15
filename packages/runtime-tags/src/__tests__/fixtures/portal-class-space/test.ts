import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [
    { target: "#a" },
    (d: Document) => {
      const a = d.getElementById("a")!;
      assert.equal(a.classList.length, 2);
      assert.equal(a.style.color, "red");
      assert.equal(a.style.getPropertyValue("--a"), "func(a;b)");
      assert.equal(a.style.getPropertyValue("--b"), "'a;b'");
      assert.ok(!a.hasAttribute("data-off"));
    },
  ],
};
