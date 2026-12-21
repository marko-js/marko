import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertTexts(document: Document) {
    let rows = "";
    document.querySelectorAll("em").forEach((em) => (rows += em.textContent));
    assert.equal(rows, text);
  });
const brand = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});

// The template loads for unrelated state, and its rows call a function with `$global` in structure a
// patch writes: the patch fills each row's text, so the client keeps neither the function nor a patcher.
export const config: TestConfig = {
  patches: true,
  steps: [brand("p"), brand("q"), shows("qkmqkm"), brand("r"), shows("rkmrkm")],
};
