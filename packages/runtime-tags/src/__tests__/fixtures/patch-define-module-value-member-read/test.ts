import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")!.textContent, text);
  });

// A `<define>` declared at the root reads a member of a module object beside an input, and is
// called under state: a patch changing the input reruns the read, which needs the member too.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a" },
    { label: "b" },
    shows("bkm"),
    click,
    click,
    { label: "c" },
    shows("ckm"),
  ],
};
