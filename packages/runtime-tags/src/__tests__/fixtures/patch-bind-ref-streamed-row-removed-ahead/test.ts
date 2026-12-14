import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, navigate, resolveAfter } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// Two patches bind into a row's body the document still streams, the second after removing the
// row ahead of it; once the body lands the page shows the second's rows and calls its function.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    {
      rows: [
        { id: "w", items: Promise.resolve([{ id: "c", label: "C1" }]) },
        {
          id: "x",
          items: resolveAfter(
            [
              { id: "a", label: "A1" },
              { id: "b", label: "B1" },
            ],
            2,
          ),
        },
      ],
    },
    navigate(() => ({
      rows: [
        { id: "w", items: Promise.resolve([{ id: "c", label: "C2" }]) },
        {
          id: "x",
          items: Promise.resolve([
            { id: "a", label: "A2" },
            { id: "b", label: "B2" },
          ]),
        },
      ],
    })),
    navigate(() => ({
      rows: [
        {
          id: "x",
          items: Promise.resolve([
            { id: "a", label: "A3" },
            { id: "b", label: "B3" },
          ]),
        },
      ],
    })),
    flush,
    click(".hold", 1),
    click(".call", 0),
    shows("B3"),
  ],
};
