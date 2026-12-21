import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertShown(document: Document) {
    assert.equal(document.querySelector("output")!.textContent, text);
  });

// A known child reading its whole input keeps the function its caller passes in a `<const>`,
// and its effect shows what it returns: a patch's bind marks the slot for a new function.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a" },
    { label: "b" },
    shows("f:b"),
    { label: "c" },
    shows("f:c"),
  ],
};
