import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

declare global {
  var __AWAIT_FAILS__: boolean | undefined;
}

const seen: unknown[] = [];
const record = (reason: unknown) => seen.push(reason);
const failNext = () => {
  seen.length = 0;
  process.on("unhandledRejection", record);
  globalThis.__AWAIT_FAILS__ = true;
};
const noneUnhandled = () => {
  process.off("unhandledRejection", record);
  globalThis.__AWAIT_FAILS__ = false;
  assert.deepEqual(seen, []);
};

// A promise no patch changes rejects on a later render with no `@catch` above it: it ends
// the response, as it ends a document, and the router loads the document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  skip_fresh_render: true,
  steps: [
    { title: "a" },
    wait,
    failNext,
    { title: "b" },
    wait,
    wait,
    noneUnhandled,
  ],
};
