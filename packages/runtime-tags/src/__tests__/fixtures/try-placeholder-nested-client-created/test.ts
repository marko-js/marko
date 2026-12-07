import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// A pending `<try>` in a pending `<try>`'s body, both created on the client: the outer
// `@placeholder` alone stays in the document, then both bodies show.
export const config: TestConfig = {
  steps: [
    {},
    show,
    flushRAF,
    named(outerPlaceholderAlone),
    wait,
    wait,
    named(bothShown),
  ],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}

function outerPlaceholderAlone(document: Document) {
  assert.equal(document.querySelector("i")!.textContent, "outer loading");
  assert.equal(document.querySelector("u, span, div"), null);
}

function bothShown(document: Document) {
  assert.equal(document.querySelector("span")!.textContent, "inner");
  assert.equal(document.querySelector("div")!.textContent, "outer");
  assert.equal(document.querySelector("i, u"), null);
}
