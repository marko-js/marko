import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function nextFrame(document: Document) {
  return new Promise(document.defaultView!.requestAnimationFrame);
}

// The last flush's frame and trailing task, after which an update flushes anew.
async function settled(document: Document) {
  await nextFrame(document);
  await new Promise(setImmediate);
}

// An act in a cancelable dispatch moves that dispatch's flush to the frame,
// even one a write before it already queued; no patch claims it, so it ends there.
async function clickLink(document: Document) {
  const link = document.querySelector("a")!;
  link.click();
  await Promise.resolve();
  assert.equal(link.textContent, "0 idle", "the flush waits for the frame");
  await nextFrame(document);
  assert.equal(link.textContent, "1 idle");
}

// An event with no default action keeps the microtask.
async function input(document: Document) {
  await settled(document);
  const window = document.defaultView!;
  document
    .querySelector("input")!
    .dispatchEvent(new window.Event("input", { bubbles: true }));
  await Promise.resolve();
  assert.equal(document.querySelector("a")!.textContent, "2 pending");
}

// So does a flush with no act, once the act's frame has passed.
async function clickButton(document: Document) {
  await settled(document);
  const button = document.querySelector("button")!;
  button.click();
  await Promise.resolve();
  assert.equal(button.textContent, "3");
}

export const config: TestConfig = {
  steps: [{}, clickLink, input, clickButton],
};
