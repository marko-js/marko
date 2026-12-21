import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flushRAF, named } from "../../utils/resolve";

function type(document: Document, value: string) {
  const input = document.querySelector("input")!;
  input.value = value;
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
function typeOne(document: Document) {
  type(document, "one");
}
function typeTwo(document: Document) {
  type(document, "two");
}
function reset(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
const startsOver = named(function assertCreationValue(document: Document) {
  assert.equal(document.querySelector("input")!.value, "a");
  assert.equal(document.querySelector("p")!.textContent, "a");
  assert.equal(document.querySelector("h1")!.textContent, "b");
});

// After a navigation that submits no form, the user's own reset returns a bound field
// and its state to the value the field was created with, as on a page without patches.
export const config: TestConfig = {
  patches: true,
  steps: [
    { q: "a" },
    typeOne,
    { q: "b" },
    typeTwo,
    reset,
    flushRAF,
    startsOver,
  ],
};
