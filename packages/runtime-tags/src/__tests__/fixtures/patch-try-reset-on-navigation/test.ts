import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

const click = (selector: string) => (doc: Document) =>
  doc.querySelector<HTMLButtonElement>(selector)!.click();

function check(page: string, text: string) {
  return (doc: Document) => {
    assert.equal(doc.querySelector(".page")!.textContent, page);
    assert.equal(doc.querySelector("p, .edit")!.textContent, text);
  };
}

export const config: TestConfig = {
  patches: true,
  // An ordinary client update keeps the catch. Navigation retries the body.
  skip_csr: true,
  steps: [
    { label: "start" },
    { error: "first" },
    click(".edit"),
    check("0", "first:1"),
    { error: "second" },
    check("0", "second:0"),
    { label: "ready" },
    check("0", "ready"),
    click(".page"),
    check("1", "client:0"),
    { label: "pending" },
    check("1", "client:0"),
    click(".page"),
    { label: "done" },
    check("2", "done"),
  ],
};
