import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const keepsState = named(function assertLink(document: Document) {
  const title = document.querySelector<HTMLInputElement>("[name=title]")!;
  assert.equal(title.value, "Post 1");
  assert.equal(title.defaultValue, "Post 1");
  assert.equal(document.querySelector("h1")!.textContent, "Post 1");
  const tags = document.querySelector<HTMLInputElement>("[name=tags]")!;
  assert.equal(tags.value, "a");
  assert.equal(tags.defaultValue, "b");
  assert.equal(document.querySelector("a")!.getAttribute("href"), "/posts/3");
});
export const first = { post: { title: "Post 1", tags: "a" }, next: "/posts/2" };
export const linked = {
  post: { title: "Post 2", tags: "b" },
  next: "/posts/3",
};

// A link to the next record, with nothing typed: the `<let>` a field is bound to keeps its
// value, as any `<let>` does, and a plain field keeps what it shows and takes the new default.
export const config: TestConfig = {
  patches: true,
  // A fresh load of the new page seeds the state with its value.
  skip_fresh_render: true,
  steps: [first, linked, keepsState],
};
