import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// A lazy template a dynamic tag renders under a `<try>` is removed while it still loads:
// the `@placeholder` it would hold up gives way to the try's content.
export const config: TestConfig = {
  delay_load: ["child"],
  steps: [{}, showThenHide, flushRAF, wait, named(showsContent)],
  // A resumed page takes its frame inside the step that hides the tag; a client render after it.
  equivalent: false,
};

// Hides the tag once the render showing it has run, its module still loading.
async function showThenHide(document: Document) {
  const button = document.querySelector<HTMLButtonElement>("button")!;
  button.click();
  await Promise.resolve();
  button.click();
}

function showsContent(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, undefined);
  assert.equal(document.querySelector("b")?.textContent, "content");
}
