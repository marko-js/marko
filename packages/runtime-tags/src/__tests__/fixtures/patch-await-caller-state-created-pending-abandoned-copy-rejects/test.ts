import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A response is abandoned after the flush that created a body the client's promise still
// holds detached, with an entry that cannot apply: the settle has no response to fail.
export const config: TestConfig = {
  patches: true,
  // Debug logs the entry's error, which optimize cannot.
  skip_parity: true,
  skip_fresh_render: true,
  steps: () => [
    {
      show: false,
      promise: Promise.resolve("a"),
      inner: Promise.resolve("i"),
      slow: Promise.resolve("s"),
    },
    wait,
    clickOpen,
    wait,
    navigate(copyRejects, abandon),
    wait,
    clickSettle,
    wait,
    named(showsTheBody),
  ],
};

function copyRejects() {
  return {
    show: true,
    promise: Promise.resolve("SECRET_server"),
    inner: Promise.reject(new Error("server copy")),
    slow: resolveAfter("SECRET_slow"),
  };
}

function abandon() {
  return "abandon";
}

function showsTheBody(document: Document) {
  assert.equal(document.querySelector("p")?.textContent, "settled");
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
