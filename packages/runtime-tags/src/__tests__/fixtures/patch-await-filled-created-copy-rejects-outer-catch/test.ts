import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A created `<await>` the patch fills holds a `<try>` around a client-settled `<await>` whose
// server copy rejects: its `PatchCatch` 0 cannot apply, so the flush rejects, as on a client
// render no outer `@catch` takes it.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  skip_parity: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), inner: Promise.resolve("i") },
    wait,
    navigate(rejects),
    wait,
    named(noOuterCatch),
  ],
};

function rejects() {
  return {
    show: true,
    promise: Promise.resolve("b"),
    inner: Promise.reject(new Error("server copy")),
  };
}

function noOuterCatch(document: Document) {
  assert.equal(document.querySelector("u"), null);
}
