import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flushRAF, named } from "../../utils/resolve";

function type(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "typed";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
function reset(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
const followsAgain = named(function assertFollowsSource(document: Document) {
  assert.equal(document.querySelector("input")!.value, "d");
  assert.equal(document.querySelector("p")!.textContent, "d");
});

// A reset discards the draft's change: the field shows its source, and the
// draft follows the next one.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { x: "a" },
    { x: "b" },
    type,
    { x: "c" },
    reset,
    flushRAF,
    { x: "d" },
    followsAgain,
  ],
};
