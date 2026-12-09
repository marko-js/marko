import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    let rows = "";
    document.querySelectorAll("em").forEach((em) => (rows += em.textContent));
    assert.equal(rows, text);
  });
const inner = (inner: boolean) => ({
  $global: { outer: true, inner, serializedGlobals: ["outer", "inner"] },
});

// Rows under a branch on one `$global` key hold a branch on another reading the outer branch's
// stable `<const>`: flipping only the inner key creates it in each resumed row, reached through both.
export const config: TestConfig = {
  patches: true,
  steps: [
    inner(true),
    inner(false),
    shows(""),
    inner(true),
    shows("kmkm"),
    click,
    click,
    inner(false),
    shows(""),
    inner(true),
    shows("kmkm"),
  ],
};
