import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// A lazy tag's module lands while its `<await>` is pending again, which holds its render; the
// `<await>` is then removed, and the `@placeholder` gives way to the try's content.
export const config: TestConfig = {
  delay_load: ["child"],
  steps: [
    {},
    showThenPend,
    flushRAF,
    wait,
    named(holdsTag),
    off,
    flushRAF,
    wait,
    named(showsContent),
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

function off(document: Document) {
  document.querySelector<HTMLButtonElement>(".off")!.click();
}

function showsContent(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, undefined);
  assert.equal(document.querySelector("b")?.textContent, "content");
}
