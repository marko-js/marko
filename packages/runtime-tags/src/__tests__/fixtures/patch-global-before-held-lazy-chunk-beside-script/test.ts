import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, release, wait } from "../../utils/resolve";

const page = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")?.textContent, text);
  });
const toggle = (document: Document) => {
  document.querySelector("button")!.click();
};

// As `patch-global-before-held-lazy-chunk`, with an effect reading the same key beside the
// text: the text shows the latest value once the chunk lands, and the effect runs once.
export const config: TestConfig = {
  patches: true,
  // The held child stays the document's render until its chunk lands, where a fresh
  // document renders the latest value.
  skip_fresh_render: true,
  hold_load: ["child"],
  // A client render loads the child at once, and keeps the `$global` it mounted with.
  skip_csr: true,
  steps: [
    page("p"),
    // Held, the child stays the document's render until its chunk lands.
    shows("pkm"),
    page("q"),
    page("r"),
    release,
    wait,
    shows("rkm"),
    page("s"),
    shows("skm"),
    toggle,
    toggle,
    shows("skm"),
  ],
};
