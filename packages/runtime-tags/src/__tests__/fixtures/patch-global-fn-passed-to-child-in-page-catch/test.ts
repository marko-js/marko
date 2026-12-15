import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")?.textContent ?? "", text);
  });
const step = (early: boolean, brand: string, unit: string) => ({
  early,
  $global: { brand, unit, serializedGlobals: ["brand", "unit"] },
});

// The page renders a `@catch` passing a child a function that reads a `<const>` of `$global`, which
// only a changed key leads client code to read: the page writes `unit` under unpatched structure.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(true, "p", "km"),
    shows("pkm"),
    step(true, "q", "km"),
    shows("qkm"),
    step(true, "q", "mi"),
    shows("qmi"),
    step(true, "r", "ft"),
    shows("rft"),
  ],
};
