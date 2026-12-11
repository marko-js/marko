import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A later patch removes the `<if>` a flush created before the flush creating its `<await>`
// body landed: the `@placeholder` the `<await>` held up gives way to the try's content.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy, supersede),
    wait,
    named(placeholderShows),
    { show: false, label: "c", promise: Promise.resolve("SECRET_later") },
    wait,
    named(contentShows),
  ],
};

function slowCopy() {
  return { show: true, label: "b", promise: resolveAfter("SECRET_server") };
}

function supersede() {
  return "supersede";
}

function placeholderShows(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, "loading");
  assert.equal(document.querySelector("b"), null);
}

function contentShows(document: Document) {
  assert.equal(document.querySelector("b")?.textContent, "c");
  assert.equal(document.querySelector("em,p"), null);
}
