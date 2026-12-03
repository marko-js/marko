import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// The `<let>` ignores a later input's promise, which never settles; the body
// holds its own state and an `<await>` of it.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: new Promise(never) },
    wait,
    named(showsInner),
  ],
};

function never() {}

function showsInner(document: Document) {
  assert.equal(document.querySelector("b")!.textContent, "k");
}
