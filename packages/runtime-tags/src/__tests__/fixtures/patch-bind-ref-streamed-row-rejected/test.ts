import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, navigate, rejectAfter } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// A patch binds a row's function by path while the document still streams the rows, which then
// reject into the try's catch: the patch's rows never apply, and the page stays usable.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { items: rejectAfter(new Error("lost"), 2) },
    navigate(() => ({
      items: Promise.resolve([
        { id: "a", label: "A2" },
        { id: "b", label: "B2" },
      ]),
    })),
    flush,
    click(".call", 0),
    shows("nothing held"),
  ],
};
