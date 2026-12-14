import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A hoist reads through content the page's bundle registers, which a patch renders: in a row
// the page has, where a patch removes it, and in a row a second patch creates.
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      rows: [
        { id: "x", items: [] },
        { id: "y", items: [{ id: "b", label: "B1" }] },
      ],
    },
    {
      rows: [
        { id: "x", items: [{ id: "a", label: "A2" }] },
        { id: "y", items: [] },
      ],
    },
    click,
    reads("x:A2"),
    {
      rows: [
        { id: "w", items: [{ id: "c", label: "C3" }] },
        { id: "x", items: [{ id: "a", label: "A3" }] },
        { id: "y", items: [{ id: "b", label: "B3" }] },
      ],
    },
    click,
    reads("w:C3,x:A3,y:B3"),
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
