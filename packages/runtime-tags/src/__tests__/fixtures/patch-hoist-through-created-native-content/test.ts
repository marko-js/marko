import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A hoist reads through the content a native tag renders in a row a patch creates.
export const config: TestConfig = {
  patches: true,
  steps: [
    { rows: [{ id: "x", items: [{ id: "a", label: "A1" }] }] },
    {
      rows: [
        { id: "w", items: [{ id: "c", label: "C2" }] },
        { id: "x", items: [{ id: "a", label: "A2" }] },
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
