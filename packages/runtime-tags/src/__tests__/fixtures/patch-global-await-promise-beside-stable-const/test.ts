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

// An `<await>` under state awaits `$global.brand` beside a stable `<const>` of its branch: a patch
// changing the key reruns the promise on the branch's scope, which reads the `<const>` there.
export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    wait,
    brand("q"),
    wait,
    shows("qkm"),
    click,
    click,
    wait,
    brand("r"),
    wait,
    shows("rkm"),
  ],
};
