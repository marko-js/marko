import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")!.textContent, text);
  });
const step = (early: boolean, brand: string) => ({
  early,
  $global: { brand, serializedGlobals: ["brand"] },
});

// A patch creates a `@catch` rendering a child that reads `$global.brand` beside a `<const>` of its
// own, which only that read takes: the created scope gets it as a seed, and a later patch reruns it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(false, "p"),
    step(true, "q"),
    shows("qkm"),
    step(true, "r"),
    shows("rkm"),
  ],
};
