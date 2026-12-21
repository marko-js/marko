import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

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

// An `<await>` body under state reads `$global` beside a stable `<const>` of the branch around it: a
// patch changing the key reruns the read on the body's scope, whose owner is that branch.
export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    wait,
    brand("q"),
    wait,
    shows("qkmx"),
    click,
    click,
    wait,
    brand("r"),
    wait,
    shows("rkmx"),
  ],
};
