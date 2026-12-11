import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A response is abandoned after the flush that created a body the client's promise still
// holds detached: the body keeps that flush's entries and shows them as the promise settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), inner: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(slowInner, abandon),
    wait,
    clickSettle,
    wait,
    named(showsItsEntries),
  ],
};

function slowInner() {
  return {
    show: true,
    promise: Promise.resolve("SECRET_server"),
    inner: resolveAfter("SECRET_inner"),
  };
}

function abandon() {
  return "abandon";
}

function showsItsEntries(document: Document) {
  assert.equal(document.querySelector("p")?.textContent, "static:settled");
  assert.equal(document.querySelector("b"), null);
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
