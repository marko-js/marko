import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export function type(document: Document) {
  const el = document.querySelector<HTMLInputElement>("[name=title]")!;
  el.value = "Typed";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}
export const keepsTyped = named(function assertTyped(document: Document) {
  const el = document.querySelector<HTMLInputElement>("[name=title]")!;
  assert.equal(el.value, "Typed");
  assert.equal(el.defaultValue, "Post 2");
});
export const saved = { post: { title: "Post 2" } };

// A plain field the user typed in keeps the text and takes the default its new page writes.
export const config: TestConfig = {
  patches: true,
  steps: [{ post: { title: "Post 1" } }, type, saved, keepsTyped],
};
