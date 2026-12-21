import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, navigate, resolveAfter } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// A patch binds a row's function by path while the document still streams the rows, so its entry
// applies once they land; the page keeps it and calls it after a later patch moved the row.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    {
      items: resolveAfter(
        [
          { id: "a", label: "A1" },
          { id: "b", label: "B1" },
        ],
        2,
      ),
    },
    navigate(() => ({
      items: Promise.resolve([
        { id: "a", label: "A2" },
        { id: "b", label: "B2" },
      ]),
    })),
    flush,
    click(".hold", 1),
    navigate(() => ({
      items: Promise.resolve([
        { id: "b", label: "B3" },
        { id: "a", label: "A3" },
      ]),
    })),
    click(".call", 0),
    shows("B3"),
  ],
};
