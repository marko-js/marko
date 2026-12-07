import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// A lazy tag's input changes before its buffered input applies, in the same run: the tag is
// created once, with the new value as its `<let>`'s initial value.
export const config: TestConfig = {
  delay_load: ["child"],
  steps: [
    {},
    loadFirst,
    wait,
    showThenIncrement,
    flushRAF,
    wait,
    named(showsNewValue),
  ],
};

// An earlier tag loads the module and input chunk the second tag shares.
function loadFirst(document: Document) {
  document.querySelector<HTMLButtonElement>(".first")!.click();
}

// Increments once the render showing the tag has run, which buffers its input behind the chunk.
async function showThenIncrement(document: Document) {
  document.querySelector<HTMLButtonElement>(".show")!.click();
  await Promise.resolve();
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}

// The module lists each value applied as a tag's input: the earlier tag's, then one for this tag.
function showsNewValue(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, undefined);
  assert.equal(document.querySelectorAll(".child")[1]?.textContent, "2/2");
  assert.equal(document.querySelectorAll(".applied")[1]?.textContent, "0,2");
}
