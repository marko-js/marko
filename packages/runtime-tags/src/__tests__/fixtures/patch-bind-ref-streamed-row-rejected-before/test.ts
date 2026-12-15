import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, rejectAfter } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// A successful patch restores the rows and their function references after a document error.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { items: rejectAfter(new Error("lost"), 2) },
    navigate(() => ({
      items: Promise.resolve([
        { id: "a", label: "A2" },
        { id: "b", label: "B2" },
      ]),
    })),
    click(".call", 0),
    shows("nothing held"),
  ],
};
