import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A live `<await>` the patch fills goes pending under a `@placeholder`, then settles with a body
// that creates a scope holding a client-settled `<await>`: its count starts before it lands.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, data: Promise.resolve("a"), inner: Promise.resolve("i") },
    wait,
    navigate(slowData, named(placeholderShows)),
    wait,
    named(bodyShows),
  ],
};

function slowData() {
  return {
    show: true,
    data: resolveAfter("b"),
    inner: Promise.resolve("SECRET_i"),
  };
}

function placeholderShows(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, "loading");
}

function bodyShows(document: Document) {
  assert.equal(document.querySelector("em"), null);
  assert.equal(document.querySelector("p")?.textContent, "b");
  assert.equal(document.querySelector("b")?.textContent, "i");
}
