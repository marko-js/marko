import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const keepsShown = named(function assertKept(document: Document) {
  const el = document.querySelector<HTMLInputElement>("[name=title]")!;
  assert.equal(el.value, "Post 1");
  assert.equal(el.defaultValue, "Post 2");
});
export const saved = { post: { title: "Post 2" } };

// A plain field nobody touched keeps what it shows and takes the default its new page writes.
export const config: TestConfig = {
  patches: true,
  // A fresh load of the new page shows its default.
  compare_defaults: true,
  steps: [{ post: { title: "Post 1" } }, saved, keepsShown],
};
