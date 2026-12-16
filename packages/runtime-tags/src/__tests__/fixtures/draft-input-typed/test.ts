import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A bound draft shows each new value until it is typed in; then it keeps the typed text.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { x: "one" },
    { x: "two" },
    type,
    { x: "three" },
    named(assertKeepsTyped),
  ],
};

function type(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "typed";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

function assertKeepsTyped(document: Document) {
  assert.equal(document.querySelector("p")!.textContent, "typed");
  assert.equal(document.querySelector("input")!.value, "typed");
}
