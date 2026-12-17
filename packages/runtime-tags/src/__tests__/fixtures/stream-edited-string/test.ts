import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";

const name = "Northumberland";

export const config: TestConfig = {
  // The client inserts the placeholder after the first render.
  equivalent: false,
  steps: () => [
    { name, delayed: resolveAfter(name, 2) },
    (document: Document) => document.querySelector("button")!.click(),
    wait,
    flush,
    wait,
    (document: Document) => document.querySelectorAll("button")[1].click(),
    named(assertSeparateEdits),
  ],
};

function assertSeparateEdits(document: Document) {
  assert.equal(document.querySelectorAll("button")[1].textContent, name + "!");
}
