import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export function type(document: Document) {
  const el = document.querySelector<HTMLInputElement>("[name=title]")!;
  el.value = "Typed";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}
export const keepsState = named(function assertEdit(document: Document) {
  const el = document.querySelector<HTMLInputElement>("[name=title]")!;
  assert.equal(el.value, "Typed");
  assert.equal(el.defaultValue, "Post 1");
  assert.equal(document.querySelector("h1")!.textContent, "Typed");
  assert.equal(document.querySelector("p")!.textContent, "Post 2");
});
export const saved = { post: { title: "Post 2" } };

// A field bound to a `<let>` the page seeds keeps the user's edit, and so does the
// `<let>`, after a save whose page renders another value; the page's own text shows it.
export const config: TestConfig = {
  patches: true,
  steps: [{ post: { title: "Post 1" } }, type, saved, keepsState],
};
