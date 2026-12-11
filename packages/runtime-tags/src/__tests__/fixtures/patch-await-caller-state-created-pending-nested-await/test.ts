import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates awaits a promise the client has pending while two flushes reach
// it, its own and a nested `<await>`'s: it shows both as the client's promise settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), inner: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(slowInner),
    wait,
    clickSettle,
    wait,
    named(showsBoth),
  ],
};

function slowInner() {
  return {
    show: true,
    promise: Promise.resolve("SECRET_server"),
    inner: resolveAfter("inner"),
  };
}

function showsBoth(document: Document) {
  assert.equal(document.querySelector("p")?.textContent, "static:settled");
  assert.equal(document.querySelector("b")?.textContent, "inner");
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
