import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")!.textContent, text);
  });
const brand = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});

// A `<define>` body a patch fills joins `$global` with a constant param, and content in a branch its
// caller's state selects reads the join: the body's scope set reaches the reader in any structure.
export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    brand("q"),
    shows("xq"),
    click,
    click,
    brand("r"),
    shows("xr"),
  ],
};
