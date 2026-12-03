import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

function open(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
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

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, open, wait, bumpThenGo],
};
