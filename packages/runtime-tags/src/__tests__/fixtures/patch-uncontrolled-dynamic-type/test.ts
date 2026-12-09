import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const steps = {
  hidden: { type: "hidden", v: "a" },
  moved: { type: "hidden", v: "b" },
  cleared: { type: "hidden" },
  text: { type: "text", v: "c" },
  crossed: { type: "hidden", v: "d" },
};
export const showsMoved = named(function assertMoved(document: Document) {
  assert.equal(document.querySelector("input")!.getAttribute("value"), "b");
});
export const showsCleared = named(function assertCleared(document: Document) {
  assert.equal(document.querySelector("input")!.getAttribute("value"), null);
});
export const showsCrossed = named(function assertCrossed(document: Document) {
  assert.equal(document.querySelector("input")!.getAttribute("value"), "d");
});

// A dynamic `type=` that resolves to one whose value is its attribute writes that
// attribute, as a client render does, also when the same patch changes the type.
export const config: TestConfig = {
  patches: true,
  // A fresh load of the text field shows its default.
  compare_defaults: true,
  steps: [
    steps.hidden,
    steps.moved,
    showsMoved,
    steps.cleared,
    showsCleared,
    steps.text,
    steps.crossed,
    showsCrossed,
  ],
};
