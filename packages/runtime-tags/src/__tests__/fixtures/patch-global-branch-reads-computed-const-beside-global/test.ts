import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")!.textContent, text);
  });
const step = (show: boolean, brand: string) => ({
  $global: { show, brand, serializedGlobals: ["show", "brand"] },
});

// A branch on `$global.show` reads `$global.brand` beside a computed `<const>` of the template: a
// patch creates the branch and fills its text, so the page links no write for the `<const>`.
export const config: TestConfig = {
  patches: true,
  steps: [
    step(false, "p"),
    step(true, "q"),
    shows("q1"),
    step(true, "r"),
    shows("r1"),
  ],
};
