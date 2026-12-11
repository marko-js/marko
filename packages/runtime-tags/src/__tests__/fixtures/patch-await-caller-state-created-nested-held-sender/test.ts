import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A first response holds a created body whose inner body's patches carry a copy that rejects;
// a second starts, and the outer value settles before its slow flush, so the inner body lands
// holding the first's patches. They name the first response, which the second's replace, so
// nothing fails the second response.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    {
      show: false,
      label: "a",
      promise: Promise.resolve("a"),
      inner: Promise.resolve("a"),
      deep: Promise.resolve("d"),
    },
    wait,
    clickOpen,
    wait,
    navigate(first),
    wait,
    navigate(second, clickSettleP),
    wait,
    clickSettleQ,
    wait,
    named(showsTheSecond),
  ],
};

function first() {
  return {
    show: true,
    label: "first",
    promise: Promise.resolve("SECRET_1"),
    inner: Promise.resolve("SECRET_1i"),
    deep: Promise.reject(new Error("first copy")),
  };
}

function second() {
  return {
    show: true,
    label: "second",
    promise: resolveAfter("SECRET_2"),
    inner: Promise.resolve("SECRET_2i"),
    deep: Promise.resolve("SECRET_2d"),
  };
}

function showsTheSecond(document: Document) {
  assert.equal(document.querySelector("b")?.textContent, "second:Q");
  assert.equal(document.querySelector("i")?.textContent, "d");
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettleP(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle-p")!.click();
}
function clickSettleQ(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle-q")!.click();
}
