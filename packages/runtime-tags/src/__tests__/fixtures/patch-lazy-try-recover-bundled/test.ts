import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

// The lazy child registers the try body. After a failed first navigation,
// the next response can recover it without shipping its markup.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { show: false },
    { show: true, fail: true, x: "first" },
    (doc: Document) =>
      assert.equal(doc.querySelector("b")?.textContent, "boom first"),
    { show: true, fail: false, x: "second" },
    (doc: Document) =>
      assert.equal(doc.querySelector("p")?.textContent, "second"),
  ],
};
