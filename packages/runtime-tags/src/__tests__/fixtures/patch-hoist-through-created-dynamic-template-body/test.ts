import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A hoist reads through the body a dynamic tag passes to the template it chooses, in a row a
// patch creates: that template's shell is on the page too, and is no content to read from.
export const config: TestConfig = {
  patches: true,
  steps: [
    { rows: [{ id: "x", big: true, items: [{ id: "a", label: "A1" }] }] },
    {
      rows: [
        { id: "w", big: false, items: [{ id: "c", label: "C2" }] },
        { id: "x", big: true, items: [{ id: "a", label: "A2" }] },
      ],
    },
    click,
    named(function assertRead(document: Document) {
      assert.equal(document.querySelector("button")!.textContent, "w:C2,x:A2");
    }),
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
