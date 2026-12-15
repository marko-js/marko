import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  skip_fresh_render: true,
  equivalent: false,
  steps: () => [
    {
      rows: [
        { key: "a", promise: Promise.resolve(1) },
        { key: "b", promise: Promise.resolve(2) },
      ],
    },
    wait,
    // Each row's catch a patch creates once its body rejects.
    navigate(() => ({
      rows: [
        { key: "a", promise: Promise.reject(new Error("x")) },
        { key: "b", promise: Promise.reject(new Error("y")) },
      ],
    })),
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
