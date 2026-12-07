import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// A lazy tag under a `<try>`, its module and input chunk loaded by an earlier tag, is removed
// before its buffered input applies: the `@placeholder` it would hold up gives way.
export const config: TestConfig = {
  delay_load: ["child"],
  steps: [
    {},
    loadFirst,
    wait,
    showThenHide,
    flushRAF,
    wait,
    named(showsContent),
  ],
};

// An earlier tag loads the module and input chunk the second tag shares.
function loadFirst(document: Document) {
  document.querySelector<HTMLButtonElement>(".first")!.click();
}

// Hides the tag once the render showing it has run, which buffers its input behind the chunk.
async function showThenHide(document: Document) {
  const button = document.querySelector<HTMLButtonElement>(".toggle")!;
  button.click();
  await Promise.resolve();
  button.click();
}

function showsContent(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, undefined);
  assert.equal(document.querySelector("b")?.textContent, "content");
}
