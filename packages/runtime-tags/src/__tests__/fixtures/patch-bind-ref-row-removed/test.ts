import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// The page keeps a function a created row bound by its path and calls it once a later patch
// removed that row: it reads the row's last value, as a client render's closure does.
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
    click(".call", 0),
    shows("B2"),
  ],
};
