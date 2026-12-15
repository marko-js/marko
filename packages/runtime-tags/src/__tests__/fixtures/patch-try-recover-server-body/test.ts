import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function check(expected: string) {
  return (document: Document) => {
    assert.equal(document.querySelector("button")!.textContent, "1");
    assert.equal(document.querySelector("p, strong")!.textContent, expected);
  };
}

export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation restores the server body.
  skip_csr: true,
  steps: [
    { value: "" },
    (document: Document) => document.querySelector("button")!.click(),
    { value: "first" },
    check("from-server-first"),
    { value: "" },
    check("missing"),
    { value: "second" },
    check("from-server-second"),
  ],
};
