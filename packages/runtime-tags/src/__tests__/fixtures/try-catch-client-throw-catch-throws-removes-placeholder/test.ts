import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, throws, wait } from "../../utils/resolve";

// A `@catch` whose setup throws with no `<try>` around it, while its `@placeholder` shows:
// the `@placeholder` leaves the page too, so it neither renders nor runs its effect again.
export const config: TestConfig = {
  steps: [{}, show, flushRAF, throws(settle), inc, named(placeholderGone)],
};

function show(document: Document) {
  document.querySelector<HTMLElement>(".show")!.click();
}

function settle() {
  return wait();
}

function inc(document: Document) {
  document.querySelector<HTMLElement>(".inc")!.click();
}

function placeholderGone(document: Document) {
  assert.equal(
    document.body.dataset.placeholderEffect,
    "0",
    "the `@placeholder`'s effect ran again",
  );
  assert.equal(document.querySelector("b, em"), null);
}
