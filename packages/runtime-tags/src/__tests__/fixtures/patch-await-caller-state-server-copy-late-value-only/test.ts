import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, resolveAfter, wait } from "../../utils/resolve";

// The server's copy settles late, and the body reads only its value, in a hole and an
// effect: the settled copy writes neither, as the client renders both.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: resolveAfter("c") },
    wait,
    titled("a"),
  ],
};

function titled(text: string) {
  return named(function assertTitle(document: Document) {
    assert.equal(document.title, text);
  });
}
