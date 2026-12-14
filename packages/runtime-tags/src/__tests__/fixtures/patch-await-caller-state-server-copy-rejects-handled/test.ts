import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import {
  named,
  navigate,
  rejectAfter,
  resolveAfter,
  wait,
} from "../../utils/resolve";

const seen: unknown[] = [];
const record = (reason: unknown) => seen.push(reason);
const listen = () => {
  seen.length = 0;
  process.on("unhandledRejection", record);
};
const noneUnhandled = () => {
  process.off("unhandledRejection", record);
  assert.deepEqual(seen, []);
};

// The body reads only the client's value; the server's copy rejects, which a page showing
// the body rejects, and the rejection is handled, not left unhandled.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  skip_fresh_render: true,
  steps: () => [
    { label: "a", promise: resolveAfter("a") },
    named(listen),
    wait,
    navigate(rejecting),
    wait,
    wait,
    named(noneUnhandled),
  ],
};

function rejecting() {
  return { label: "b", promise: rejectAfter(new Error("server copy")) };
}
