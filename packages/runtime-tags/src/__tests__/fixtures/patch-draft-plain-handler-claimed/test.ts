import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function next(document: Document) {
  document.querySelector<HTMLElement>("a.next")!.click();
}

// Once the page's patch has ended, a few tasks later, the change still shows.
const keepsFifty = named(async function assertKept(document: Document) {
  for (let i = 5; i--;) await new Promise(setImmediate);
  assert.equal(document.querySelector("a.next")!.textContent, "50");
});

function fifty(document: Document) {
  document.querySelector("button")!.click();
}

// A link's render waits for the frame, whether or not a navigation follows.
async function top(document: Document) {
  document.querySelector<HTMLElement>("a.top")!.click();
  await Promise.resolve();
  assert.equal(document.querySelector("a.next")!.textContent, "5");
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// A plain handler on a link a navigation starts from changes the draft in that
// navigation's act, so the page it brings shows; on a link no navigation follows
// the act ends with no answer, and on a button the change is outside any act and keeps.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act, nor patch runtime to open one.
  skip_csr: true,
  steps: [
    { page: 1 },
    navigate({ page: 5 }, undefined, next),
    top,
    { page: 7 },
    // A navigation a button's click starts claims no change: no act holds it.
    navigate({ page: 8 }, undefined, fifty),
    keepsFifty,
  ],
};
