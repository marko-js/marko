import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";

const page = (brand: string) => ({
  promise: resolveAfter(1),
  $global: { brand, serializedGlobals: ["brand"] },
});
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")?.textContent, text);
  });

// As `patch-global-before-streamed-await-body`, with an effect reading the same key beside
// the text: the text shows the latest value once it lands, and the effect runs once.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: () => [
    page("p"),
    page("q"),
    page("r"),
    wait,
    flush,
    wait,
    shows("rkm"),
    page("s"),
    wait,
    shows("skm"),
  ],
};
