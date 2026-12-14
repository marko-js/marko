import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const first = { id: "a" };
export const moved = { id: "b" };
export const cleared = {};
export const showsMoved = named(function assertMoved(document: Document) {
  assert.equal(document.querySelector("input")!.getAttribute("value"), "b");
});
export const showsCleared = named(function assertCleared(document: Document) {
  assert.equal(document.querySelector("input")!.getAttribute("value"), null);
});

// A hidden field whose change handler is nullish writes its `value` attribute, as a client
// render does, so it submits each page's value.
export const config: TestConfig = {
  patches: true,
  steps: [first, moved, showsMoved, cleared, showsCleared],
};
