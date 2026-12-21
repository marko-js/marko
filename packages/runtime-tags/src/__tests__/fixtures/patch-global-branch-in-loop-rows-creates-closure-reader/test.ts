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
const brand = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});

// A branch a `$global` key chooses in each loop row reads a stable `<const>` of the stateful branch
// around the loop: a patch changing the key has the client create it, read through the row's owner.
export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    brand("q"),
    shows("qkmqkm"),
    click,
    click,
    brand("r"),
    shows("other kmother km"),
  ],
};
