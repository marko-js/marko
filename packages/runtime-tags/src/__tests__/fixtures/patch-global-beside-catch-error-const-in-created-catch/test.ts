import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")!.textContent, text);
  });
const step = (early: boolean, brand: string) => ({
  early,
  $global: { brand, serializedGlobals: ["brand"] },
});

// A patch creates a `@catch` reading `$global` beside a `<const>` of the error: the created scope
// takes the `<const>` as a seed, not the error it derives from, and a later patch reruns the read.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(false, "p"),
    step(true, "q"),
    shows("qearly!"),
    step(true, "r"),
    shows("rearly!"),
  ],
};
