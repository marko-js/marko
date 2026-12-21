import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("span")!.textContent, text);
  });
const n = (n: number) => ({ $global: { n, serializedGlobals: ["n"] } });

// A child's `<let>` is read in an `<await>` of a value of `$global` and an input its call passes a
// constant: a patch writes the settled value on the child's patched scope, read beside the `<let>`.
export const config: TestConfig = {
  patches: true,
  steps: [n(1), wait, n(2), wait, shows("4"), n(3), wait, shows("5")],
};
