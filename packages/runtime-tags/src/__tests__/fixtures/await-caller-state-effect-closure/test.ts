import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

const titled = (text: string) =>
  named(function assertTitle(document: Document) {
    assert.equal(document.title, text);
  });

// An effect in the `<await>` body reads input as a closure, which a later input
// changes.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    titled("a"),
    { label: "b", promise: Promise.resolve("b") },
    wait,
    titled("b"),
  ],
};
