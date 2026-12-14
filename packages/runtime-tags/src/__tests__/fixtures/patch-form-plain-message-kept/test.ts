import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export function type(document: Document) {
  const el = document.querySelector("textarea")!;
  el.value = "hello";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}
export const keepsText = named(function assertSent(document: Document) {
  const el = document.querySelector("textarea")!;
  assert.equal(el.value, "hello");
  assert.equal(el.defaultValue, "");
  assert.equal(document.querySelectorAll("li").length, 1);
});
export const sent = { messages: [{ id: 1, text: "hello" }] };

// A plain message box keeps the sent text after the send, whose page lists the message:
// no navigation resets a form.
export const config: TestConfig = {
  patches: true,
  steps: [{ messages: [] }, type, sent, keepsText],
};
