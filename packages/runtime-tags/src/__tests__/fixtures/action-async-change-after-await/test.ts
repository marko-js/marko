import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

async function frames(document: Document) {
  for (let i = 3; i--;) {
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(setImmediate);
  }
}

async function save(document: Document) {
  document.querySelector("button")!.click();
  await frames(document);
}

// Clicking plain text while the action waits must not claim its next render.
const resume = named(async function resume(document: Document) {
  document.querySelector("p")!.click();
  await frames(document);
  (document.defaultView as any).resume();
  await frames(document);
  assert.equal(document.querySelector("p")!.textContent, "saved pending");
  assert.equal(document.querySelector("b")?.textContent, "first");
  assert.equal(document.querySelector("i"), null);
});

async function settle(document: Document) {
  (document.defaultView as any).settle("second");
  await frames(document);
}

export const config: TestConfig = {
  steps: [{}, save, resume, settle],
};
