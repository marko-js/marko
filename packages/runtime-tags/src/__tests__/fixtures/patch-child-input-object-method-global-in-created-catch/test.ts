import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const theme = (name: string) =>
  named(function assertTheme(document: Document) {
    for (const b of document.querySelectorAll("b")) {
      assert.equal(b.className, name);
    }
  });
const step = (early: boolean, theme: string) => ({
  early,
  $global: { theme, serializedGlobals: ["theme"] },
});

// A patch creates a `@catch` passing constants to a child whose method reads them and `$global`:
// the created scope takes what the method reads, and a later patch changing the key reruns it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(false, "t"),
    step(true, "t"),
    theme("t"),
    step(true, "u"),
    theme("u"),
  ],
};
