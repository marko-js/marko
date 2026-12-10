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

// A child calls a function with `$global` beside a param its caller passes from a `<let>`: a click
// reruns the join on the resumed child, reading the function, so it registers unconditionally.
export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    click,
    shows("pkm2"),
    brand("q"),
    shows("qkm2"),
    click,
    shows("qkm3"),
  ],
};
