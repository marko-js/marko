import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("span")!.textContent, text);
  });
const n = (n: number) => ({ $global: { n, serializedGlobals: ["n"] } });

// A child's `<let>` joins a value of `$global` and an input its call passes a constant: a patch
// writes the value on the child's patched scope, and the client's join reads the `<let>` there.
export const config: TestConfig = {
  patches: true,
  steps: [n(1), n(2), shows("4"), n(3), shows("5")],
};
