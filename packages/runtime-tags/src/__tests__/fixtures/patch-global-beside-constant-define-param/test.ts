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

// A `<define>` called under state reads `$global` beside a param its call passes a constant: a
// patch changing the key reruns the read on the resumed scope, which holds the param.
export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    brand("q"),
    shows("qkm"),
    click,
    click,
    brand("r"),
    shows("rkm"),
  ],
};
