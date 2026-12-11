import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// The next response supersedes one that created a body the client's promise still holds
// detached: the body takes the next one's entries, and shows them as the promise settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    {
      show: false,
      label: "a",
      promise: Promise.resolve("a"),
      inner: Promise.resolve("a"),
    },
    wait,
    clickOpen,
    wait,
    navigate(slowInner, supersede),
    wait,
    navigate(next),
    wait,
    clickSettle,
    wait,
    named(showsTheNext),
  ],
};

function slowInner() {
  return {
    show: true,
    label: "first",
    promise: Promise.resolve("SECRET_server"),
    inner: resolveAfter("SECRET_inner"),
  };
}

function supersede() {
  return "supersede";
}

function next() {
  return {
    show: true,
    label: "next",
    promise: Promise.resolve("SECRET_next"),
    inner: Promise.resolve("inner"),
  };
}

function showsTheNext(document: Document) {
  assert.equal(document.querySelector("p")?.textContent, "next:settled");
  assert.equal(document.querySelector("b")?.textContent, "inner");
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
