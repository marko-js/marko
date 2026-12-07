import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// A lazy tag's module lands while its `<await>` is pending again: the tag renders once the
// `<await>` settles, with the settled value as its `<let>`'s initial value.
export const config: TestConfig = {
  delay_load: ["child"],
  steps: [
    {},
    showThenPend,
    flushRAF,
    wait,
    named(holdsTag),
    settle,
    named(showsSettledValue),
  ],
  // A resumed page lands the module inside the step that makes the `<await>` pending.
  equivalent: false,
};

// Makes the `<await>` pending once the render showing the tag has run, its module still loading.
async function showThenPend(document: Document) {
  document.querySelector<HTMLButtonElement>(".show")!.click();
  await Promise.resolve();
  document.querySelector<HTMLButtonElement>(".pend")!.click();
}

function holdsTag(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, "loading");
  assert.equal(document.querySelector(".child"), null);
}

function settle(document: Document) {
  document.querySelector<HTMLButtonElement>(".settle")!.click();
}

function showsSettledValue(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, undefined);
  assert.equal(document.querySelector(".child")?.textContent, "2/2");
}
