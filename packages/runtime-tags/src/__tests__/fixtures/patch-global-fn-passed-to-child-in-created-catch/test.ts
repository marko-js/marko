import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")!.textContent, text);
  });
const step = (early: boolean, brand: string, unit: string) => ({
  early,
  $global: { brand, unit, serializedGlobals: ["brand", "unit"] },
});

// A patch creates a `@catch` passing a child a function that reads a `<const>` of `$global`: the
// patch binds the child's input to it, registered by the content that creates the `@catch`.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  // The caught try keeps its `@catch`, where a fresh document renders the body.
  skip_fresh_render: true,
  steps: [
    step(false, "p", "km"),
    step(true, "q", "km"),
    shows("qkm"),
    step(true, "q", "mi"),
    shows("qmi"),
    step(true, "r", "mi"),
    shows("rmi"),
    step(false, "r", "mi"),
    step(true, "s", "ft"),
    shows("sft"),
  ],
};
