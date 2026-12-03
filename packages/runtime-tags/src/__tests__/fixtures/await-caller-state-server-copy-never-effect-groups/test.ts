import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// The `<let>` ignores a later input's promise, which never settles; an effect
// in a `<define>` body's `<await>` reads the value.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: new Promise(never) },
    wait,
    named(ran),
    clickSwap,
    wait,
    named(ran),
  ],
};

function never() {}

function ran(document: Document) {
  const text = document.querySelector("p")!.textContent;
  assert.equal(document.body.dataset.v, text);
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
