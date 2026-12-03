import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    {
      rows: [
        { key: "a", promise: Promise.resolve(1) },
        { key: "b", promise: Promise.resolve(2) },
      ],
    },
    wait,
    // Each row's catch, once its body rejects.
    {
      rows: [
        { key: "a", promise: rejected(new Error("x")) },
        { key: "b", promise: rejected(new Error("y")) },
      ],
    },
    wait,
    named(checkIds),
  ],
};
function checkIds(document: Document) {
  const seen = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!seen.has(input.id), "duplicate " + input.id);
    seen.add(input.id);
    assert.equal(input.labels?.length, 1);
  }
  assert.equal(seen.size, 2);
}

function rejected(error: Error) {
  const promise = Promise.reject(error);
  promise.catch(ignore);
  return promise;
}

function ignore() {}
