import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// The `<let>` ignores a later input's promise, which never settles; the body's
// text and an effect read only the value.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: new Promise(never) },
    wait,
    titled("a"),
  ],
};

function never() {}

function titled(text: string) {
  return named(function assertTitle(document: Document) {
    assert.equal(document.title, text);
  });
}
