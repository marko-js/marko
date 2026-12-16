import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, throws } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  steps: [
    { title: "start" },
    edit,
    throws(async function reset(document: Document) {
      await new Promise((resolve) => {
        document.defaultView!.addEventListener("error", resolve, {
          once: true,
        });
        document.querySelector("form")!.reset();
      });
    }),
    { title: "next" },
    named(function followsSource(document: Document) {
      assert.equal(document.querySelector("p")!.textContent, "next");
    }),
    edit,
    function change(document: Document) {
      document.querySelector("button")!.click();
    },
    flushRAF,
    named(function keepsEdit(document: Document) {
      assert.equal(document.querySelector("p")!.textContent, "typed");
    }),
  ],
};

function edit(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "typed";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
