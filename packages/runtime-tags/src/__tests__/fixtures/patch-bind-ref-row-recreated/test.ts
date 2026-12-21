import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// The page keeps a function a created row bound by its path; a later patch removes the row and
// the next creates one under the same key. The call reads the kept row, as a closure does.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: "a", label: "A1" }] },
    {
      items: [
        { id: "a", label: "A2" },
        { id: "b", label: "B2" },
      ],
    },
    click(".hold", 1),
    { items: [{ id: "a", label: "A3" }] },
    {
      items: [
        { id: "a", label: "A4" },
        { id: "b", label: "B4" },
      ],
    },
    click(".call", 0),
    shows("B2"),
  ],
};
