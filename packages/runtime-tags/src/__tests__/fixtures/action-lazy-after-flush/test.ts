import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

function open(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}

// A render whose trailing flush runs, so the scheduler has made its channel
// before the action's module loads.
async function bump(document: Document) {
  document.querySelector<HTMLElement>("button.bump")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

// An act whose dispatch comes while a flush waits for its trailing task ends
// there, though its action's module loaded after the scheduler made its channel.
async function bumpThenGo(document: Document) {
  document.querySelector<HTMLElement>("button.bump")!.click();
  await Promise.resolve();
  document.querySelector<HTMLElement>("button.go")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

// The same, the dispatch landing after the frame that posted the trailing flush,
// whose task then runs through the act wrapper.
async function bumpFrameThenGo(document: Document) {
  document.querySelector<HTMLElement>("button.bump")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  const go = document.querySelector<HTMLElement>("button.go")!;
  go.click();
  // The trailing flush's task ran: it left the act's render to the frame.
  await new Promise(setImmediate);
  assert.equal(go.textContent, "idle");
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, bump, open, wait, bumpThenGo, bumpFrameThenGo],
};
