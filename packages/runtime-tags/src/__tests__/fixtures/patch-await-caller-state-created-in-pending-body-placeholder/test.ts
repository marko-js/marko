import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// A live client-settled `<await>` whose client value is pending under a `@placeholder`; a patch
// creates a scope in its body holding a client-settled `<await>`: the `@placeholder` stays up.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), inner: Promise.resolve("i") },
    wait,
    clickOpen,
    wait,
    named(placeholderShows),
    {
      show: true,
      promise: Promise.resolve("SECRET_b"),
      inner: Promise.resolve("SECRET_i"),
    },
    wait,
    named(placeholderShows),
    clickSettle,
    wait,
    named(bodyShows),
  ],
};

function placeholderShows(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, "loading");
  assert.equal(document.querySelector("p"), null);
}

function bodyShows(document: Document) {
  assert.equal(document.querySelector("em"), null);
  assert.equal(document.querySelector("p")?.textContent, "settled");
  assert.equal(document.querySelector("b")?.textContent, "i");
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
