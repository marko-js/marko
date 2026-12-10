import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function type(document: Document) {
  const el = document.querySelector("textarea")!;
  el.value = "hello";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}
const keepsText = named(function assertComposer(document: Document) {
  const el = document.querySelector("textarea")!;
  assert.equal(el.value, "hello");
  assert.equal(el.defaultValue, "");
  assert.equal(document.querySelector("p")!.textContent, "hello");
  assert.equal(document.querySelector("button")!.disabled, false);
});

// A composer bound, through a wrapper, to state a child returns keeps the sent message
// and its state after the send, though the new page renders it empty.
export const config: TestConfig = {
  patches: true,
  steps: [{}, type, {}, keepsText],
};
