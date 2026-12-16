import assert from "node:assert";

import type { TestConfig } from "../../main.test";

async function frames(document: Document) {
  for (let i = 5; i--;) {
    await new Promise(setImmediate);
    await new Promise(document.defaultView!.requestAnimationFrame);
  }
}

function click(document: Document, text: string) {
  document
    .querySelectorAll("button")
    .values()
    .find((button) => button.textContent === text)!
    .click();
}

// An act's `<await>` superseded by a settled value: once the act's own value settles,
// `pending` is false, checked within the step, before the harness's own run.
async function loadThenCachedThenSettle(document: Document) {
  click(document, "load");
  await frames(document);
  click(document, "cached");
  await frames(document);
  (document.defaultView as any).settleLoad("late");
  await frames(document);
  assert.equal(document.querySelector("p")!.textContent, "idle");
}

export const config: TestConfig = {
  // A client render starts with the settled value, so it shows no placeholder.
  equivalent: false,
  steps: [{}, loadThenCachedThenSettle],
};
