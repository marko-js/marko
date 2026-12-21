import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A hoist reads through a tag body with no markup in a row a patch creates: its shell has no walks.
export const config: TestConfig = {
  patches: true,
  steps: [
    { rows: [{ id: "x" }] },
    { rows: [{ id: "w" }, { id: "x" }] },
    click,
    named(function assertRead(document: Document) {
      assert.equal(document.querySelector("button")!.textContent, "w,x");
    }),
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
