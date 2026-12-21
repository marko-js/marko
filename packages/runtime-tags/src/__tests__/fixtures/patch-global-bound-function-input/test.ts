import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const page = (match: RegExp) => ({
  match,
  $global: { theme: "dark", serializedGlobals: ["theme"] },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    page(/x/g),
    page(/a/g),
    named(function check(document: Document) {
      assert.equal(document.querySelector("b")?.textContent, "a");
    }),
  ],
};
