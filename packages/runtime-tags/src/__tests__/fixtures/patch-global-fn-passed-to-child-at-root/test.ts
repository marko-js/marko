import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")?.textContent ?? "", text);
  });
const step = (brand: string, unit: string) => ({
  $global: { brand, unit, serializedGlobals: ["brand", "unit"] },
});

// The root passes a child a function that reads a `<const>` of `$global`, in structure every patch
// fills: the page writes neither the function nor `unit`, and each patch renders the text.
export const config: TestConfig = {
  patches: true,
  steps: [
    step("p", "km"),
    shows("pkm"),
    step("q", "km"),
    shows("qkm"),
    step("q", "mi"),
    shows("qmi"),
    step("r", "ft"),
    shows("rft"),
  ],
};
