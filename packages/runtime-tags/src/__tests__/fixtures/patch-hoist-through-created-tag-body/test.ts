import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A hoist reads through the tag body of each row: through the rows a patch creates, then
// through those a second patch creates, and not through the row it removes.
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
    reads("w:C2,x:A2"),
    {
      rows: [
        { id: "v", items: [{ id: "d", label: "D3" }] },
        { id: "w", items: [{ id: "c", label: "C3" }] },
      ],
    },
    click,
    reads("v:D3,w:C3"),
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

function reads(text: string) {
  return named(function assertRead(document: Document) {
    assert.equal(document.querySelector("button")!.textContent, text);
  });
}
