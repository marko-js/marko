import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};
// The page's Content Security Policy refuses the next flush's script, as one that does not
// allow the document's nonce does.
const refuseFlushScript = named(function refuseFlushScript(document: Document) {
  document.head.appendChild = <T extends Node>(node: T) => node;
});
const allowFlushScripts = named(function allowFlushScripts(document: Document) {
  Reflect.deleteProperty(document.head, "appendChild");
});

// As `patch-held-lazy-chunk-rejected-flush-keeps-closure-render`, beside a `<lifecycle>` that
// re-triggers itself, so a write always waits for the schedule's next run as the chunk lands:
// the content still renders the `<let>`'s value as the chunk resumes it, and the next patch applies.
export const config: TestConfig = {
  patches: true,
  // The page's own load of the chunk never lands; the patch loads it.
  hold_load: ["child.marko.load"],
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  // A client render has no flush for the page to refuse.
  skip_csr: true,
  steps: [
    { label: "a" },
    click,
    refuseFlushScript,
    { label: "b" },
    wait,
    named(function rendersTheLet(document: Document) {
      assert.equal(document.querySelector("b")?.textContent, "1");
    }),
    allowFlushScripts,
    { label: "c" },
    named(function appliesTheNextPatch(document: Document) {
      assert.equal(document.querySelector("i")?.textContent, "c");
    }),
    click,
  ],
};
