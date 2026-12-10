import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// Every style keeps or takes the document's nonce, never a patch request's: a live
// spread keeps it, and a created one (spread or not) takes it in its setup.
function documentNonces(document: Document) {
  for (const style of document.querySelectorAll("style")) {
    assert.equal(style.getAttribute("nonce"), "doc");
  }
}

export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { page: 0, attrs: { "data-x": "0" }, $global: { cspNonce: "doc" } },
    { page: 1, attrs: { "data-x": "1" }, $global: { cspNonce: "patch1" } },
    named(documentNonces),
    { page: 2, attrs: { "data-x": "2" }, $global: { cspNonce: "patch2" } },
    named(documentNonces),
  ],
};
