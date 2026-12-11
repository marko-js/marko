import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A caught try keeps the error it caught, while its `@catch` follows what it reads from outside:
// a later patch's promise for the root's `data` settles into its `<await>` (both settle at once,
// so no flush lands late).
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, label: "a", data: Promise.resolve("a") },
    navigate(() => ({ fail: true, label: "L", data: Promise.resolve("l") })),
    wait,
    navigate(() => ({ fail: true, label: "M", data: Promise.resolve("m") })),
    wait,
    named(function followsTheOutsideValue(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "L");
      assert.equal(document.querySelector("b")!.textContent, "L:m");
    }),
  ],
};
