import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const page = (other: number) => ({
  other,
  $global: { theme: "dark", serializedGlobals: ["theme"] },
});

// A client edit to a key the server never sends is not a patch dependency.
export const config: TestConfig = {
  patches: true,
  steps: [
    page(1),
    page(2),
    (document: Document) => document.querySelector("button")!.click(),
    page(3),
    named(function checkRuns(document: Document) {
      assert.equal(document.defaultView!.effectRuns, 1);
    }),
  ],
};
