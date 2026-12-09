import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, navigate, resolveAfter } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// A patch binds a row's function by path while the document streams a try whose body holds a
// second streaming try with the rows; the page keeps it and calls it after a patch removed the row.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    {
      outer: resolveAfter("o1", 1),
      items: resolveAfter(
        [
          { id: "a", label: "A1" },
          { id: "b", label: "B1" },
        ],
        3,
      ),
    },
    navigate(() => ({
      outer: Promise.resolve("o2"),
      items: Promise.resolve([
        { id: "a", label: "A2" },
        { id: "b", label: "B2" },
      ]),
    })),
    flush,
    flush,
    click(".hold", 1),
    navigate(() => ({
      outer: Promise.resolve("o3"),
      items: Promise.resolve([{ id: "a", label: "A3" }]),
    })),
    click(".call", 0),
    shows("B2"),
  ],
};
