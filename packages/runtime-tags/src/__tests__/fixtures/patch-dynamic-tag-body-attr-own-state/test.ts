import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

function showsLatestNote(document: Document) {
  assert.equal(document.querySelector("main em")?.textContent, "d");
}

// A `<define>` handed as an attribute to a dynamic tag's template, which renders it under
// its own state: the content the client shows again takes each patch's value.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, note: "a" },
    { on: true, note: "b" },
    toggle,
    toggle,
    { on: true, note: "c" },
    toggle,
    { on: true, note: "d" },
    toggle,
    named(showsLatestNote),
  ],
};
