import assert from "node:assert";

import type { TestConfig } from "../../main.test";

// A sync act whose click navigates nowhere ends with its update's render, and its
// undone change renders in the same task: the frame never paints it.
async function click(document: Document) {
  document.querySelector<HTMLElement>("button.act")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// The act's click lands after the frame that posted a trailing flush, whose task
// leaves the act's render to the frame where the act is classified first.
async function bumpFrameThenClick(document: Document) {
  document.querySelector<HTMLElement>("button.bump")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  const act = document.querySelector<HTMLElement>("button.act")!;
  act.click();
  await new Promise(setImmediate);
  assert.equal(act.textContent, "2");
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

export const config: TestConfig = {
  steps: [{}, click, bumpFrameThenClick],
};
