import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// Each flush runs as a script carrying the document's nonce, the live `$global`'s,
// and what the client creates takes it too, never the patch request's.
let flushNonces: string[] = [];
function recordFlushNonces(document: Document) {
  const { head } = document;
  const append = head.appendChild;
  flushNonces = [];
  head.appendChild = <T extends Node>(node: T) => {
    if (node.nodeName === "SCRIPT") {
      flushNonces.push((node as unknown as HTMLScriptElement).nonce);
    }
    return append.call(head, node) as T;
  };
}

function ranWithDocumentNonce(document: Document) {
  assert.deepEqual([...new Set(flushNonces)], ["doc"]);
  assert.deepEqual(
    [...document.querySelectorAll("style")].map((style) =>
      style.getAttribute("nonce"),
    ),
    ["doc"],
  );
}

export const config: TestConfig = {
  patches: true,
  equivalent: false,
  // A client render has no flushes.
  skip_csr: true,
  steps: [
    { page: 0, $global: { cspNonce: "doc" } },
    wait,
    named(recordFlushNonces),
    { page: 1, $global: { cspNonce: "patch" } },
    wait,
    named(ranWithDocumentNonce),
  ],
};
