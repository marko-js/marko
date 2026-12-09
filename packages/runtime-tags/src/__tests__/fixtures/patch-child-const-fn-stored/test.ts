import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};
const shows = (text: string) =>
  named(function assertShown(document: Document) {
    assert.equal(document.querySelector("output")!.textContent, text);
  });

// A known child keeps the function its caller passes in a `<const>` beside its own state, and
// its effect shows what the function returns: a patch's bind marks the slot for a new function.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a" },
    { label: "b" },
    shows("f:b"),
    { label: "c" },
    shows("f:c"),
    click,
    shows("-"),
    { label: "d" },
    click,
    shows("f:d"),
  ],
};
