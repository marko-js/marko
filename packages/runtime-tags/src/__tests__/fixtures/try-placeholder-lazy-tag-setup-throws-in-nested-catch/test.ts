import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// A lazy tag's setup throws once its module lands: the nearer `@catch` renders, and the
// `@placeholder` of the `<try>` above it gives way to it.
export const config: TestConfig = {
  delay_load: ["child"],
  steps: [{}, show, flushRAF, wait, named(showsCatch)],
  // A resumed page lands the module inside the step that shows the tag; a client render after its frame.
  equivalent: false,
};

function show(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}

function showsCatch(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, undefined);
  assert.equal(document.querySelector("i")?.textContent, "caught setup failed");
}
