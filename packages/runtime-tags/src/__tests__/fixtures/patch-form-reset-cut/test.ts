import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, rejectAfter } from "../../utils/resolve";

// The field as the step typed into it: a pending `<await>` detaches its body.
let msg: HTMLInputElement;
function type(document: Document) {
  msg = document.querySelector("[name=msg]")!;
  msg.value = "typed";
  msg.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
function send(document: Document) {
  document.querySelector("form")!.requestSubmit();
}
const kept = named(function assertKept() {
  assert.equal(msg.value, "typed");
});

// A response that fails before the flush settling the body holding its form (an
// `<await>` rejecting with no `@catch` cuts it) resets nothing.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  expect_rejection: true,
  stay_on_rejection: true,
  steps: () => [
    { thread: Promise.resolve("t1") },
    type,
    navigate(
      () => ({ thread: rejectAfter(new Error("boom")) }),
      undefined,
      send,
    ),
    kept,
  ],
};
