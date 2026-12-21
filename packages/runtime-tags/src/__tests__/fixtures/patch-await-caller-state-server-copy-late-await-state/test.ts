import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, resolveAfter, wait } from "../../utils/resolve";

// The server's copy settles late, and the body holds client state, a hole of it and an
// `<await>` of it, which no patch writes once the copy settles.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: resolveAfter("c") },
    wait,
    named(showsInner),
  ],
};

function showsInner(document: Document) {
  assert.equal(document.querySelector("b")!.textContent, "k");
}
