import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, rejectAfter } from "../../utils/resolve";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();
const shows = (text: string) =>
  named(function assertCalledText(document: Document) {
    assert.equal(document.querySelector(".call")!.textContent, text);
  });

// The document shows the try's `@catch` before a patch binds into the body's rows, which the
// caught try never renders: the references find no body to wait for, and the page stays usable.
export const config: TestConfig = {
  patches: true,
  // The caught try keeps its `@catch`, where a fresh document renders the body.
  skip_fresh_render: true,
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
