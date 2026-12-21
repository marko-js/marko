import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter } from "../../utils/resolve";

// The GET lacks the body shell. Its first flush must leave the local catch
// alone until the server supplies the new error.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: () => [
    { label: "first", value: Promise.resolve("ok") },
    click,
    click,
    navigate(failOnServer),
    checkError,
  ],
};

function click(doc: Document) {
  doc.querySelector("button")!.click();
}

function failOnServer() {
  return { label: "second", value: rejectAfter(new Error("server"), 1) };
}

function checkError(doc: Document) {
  assert.equal(doc.querySelector("p")?.textContent, "server");
}
