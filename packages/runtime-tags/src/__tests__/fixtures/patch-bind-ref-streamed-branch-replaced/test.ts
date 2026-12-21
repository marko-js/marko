import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, navigate, resolveAfter } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// A patch binds a function under the `<else>` of a body the document still streams with its `<if>`:
// the body lands, the patch replaces the branch, and the page keeps the function and calls it.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { data: resolveAfter({ first: true, label: "A1" }, 2) },
    navigate(() => ({ data: Promise.resolve({ first: false, label: "A2" }) })),
    flush,
    click(".hold", 0),
    click(".call", 0),
    shows("second:A2"),
  ],
};
