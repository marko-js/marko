import assert from "node:assert";

import type { TestConfig } from "../../main.test";

async function frames(document: Document) {
  for (let i = 5; i--;) {
    await new Promise(setImmediate);
    await new Promise(document.defaultView!.requestAnimationFrame);
  }
}

// Two calls from an event that isn't cancelable, neither changing state: once both
// settle, `pending` is false, checked within the step, before the harness's own run.
async function typeTwiceThenSettle(document: Document) {
  const input = document.querySelector("input")!;
  const window = document.defaultView as any;
  input.dispatchEvent(new window.Event("input", { bubbles: true }));
  await frames(document);
  input.dispatchEvent(new window.Event("input", { bubbles: true }));
  await frames(document);
  window.settles[0]();
  await frames(document);
  window.settles[1]();
  await frames(document);
  assert.equal(document.querySelector("p")!.textContent, "idle");
}

export const config: TestConfig = {
  steps: [{}, typeTwiceThenSettle],
};
