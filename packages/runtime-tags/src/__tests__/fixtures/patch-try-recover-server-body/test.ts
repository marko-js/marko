import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function check(expected: string) {
  return (document: Document) => {
    assert.equal(document.querySelector("button")!.textContent, "1");
    assert.equal(document.querySelector("p, strong")!.textContent, expected);
  };
}

export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  // A later GET reuses the shell delivered with the form result.
  patches: ["POST", "GET", "GET"],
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
