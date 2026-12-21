import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

const page = (brand: string, more = false) => ({
  more,
  $global: { brand, serializedGlobals: ["brand"] },
});
// The page's Content Security Policy refuses the next flush's script, as one that does not
// allow the document's nonce does.
const refuseFlushScript = named(function refuseFlushScript(document: Document) {
  document.head.appendChild = <T extends Node>(node: T) => node;
});
const allowFlushScripts = named(function allowFlushScripts(document: Document) {
  Reflect.deleteProperty(document.head, "appendChild");
});

// A patch changes a `$global` key a lazy child reads before the child's chunk landed. The patch
// that loads the chunk rejects before any entry applies, so the page stays as it was: the
// child shows the patched value as the chunk resumes it, and the next patch reaches it.
export const config: TestConfig = {
  patches: true,
  // The page's own load of the chunk never lands; the patch loads it.
  hold_load: ["child.marko.load"],
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  // The child stays the document's render until its chunk lands.
  skip_fresh_render: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: [
    page("p"),
    page("q"),
    refuseFlushScript,
    // Creating another child loads the chunk.
    page("q", true),
    wait,
    named(function showsThePatchedValue(document: Document) {
      assert.equal(document.querySelector("em")?.textContent, "q");
    }),
    allowFlushScripts,
    page("r"),
    named(function showsTheNextValue(document: Document) {
      assert.equal(document.querySelector("em")?.textContent, "r");
    }),
  ],
};
