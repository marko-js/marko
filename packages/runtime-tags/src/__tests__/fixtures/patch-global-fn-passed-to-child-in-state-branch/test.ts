import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")?.textContent ?? "", text);
  });
const step = (brand: string, unit: string) => ({
  $global: { brand, unit, serializedGlobals: ["brand", "unit"] },
});

// A state branch passes a child a function that reads a `<const>` of `$global`: the client creates
// the branch, whose code keeps the function's registration, and a patch re-runs the child's read.
export const config: TestConfig = {
  patches: true,
  steps: [
    step("p", "km"),
    shows("pkm"),
    step("q", "km"),
    shows("qkm"),
    step("q", "mi"),
    shows("qmi"),
    click,
    shows(""),
    step("r", "ft"),
    click,
    shows("rft"),
    step("s", "in"),
    shows("sin"),
  ],
};
