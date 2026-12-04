import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

function typeText(text: string) {
  return function type(document: Document) {
    const input = document.querySelector("input")!;
    input.value = text;
    input.dispatchEvent(
      new document.defaultView!.Event("input", { bubbles: true }),
    );
  };
}

function send(document: Document) {
  document.querySelector("form")!.requestSubmit();
}

function shows(value: string) {
  return named(async function assertShown(document: Document) {
    // The patch ends once its body has, some tasks after its last flush applied.
    const button = document.querySelector("button")!;
    for (let i = 100; i-- && button.disabled;) {
      await new Promise(document.defaultView!.requestAnimationFrame);
    }
    assert.equal(button.disabled, false);
    assert.equal(document.querySelector("input")!.value, value);
  });
}

// The chat composer as a plain field under patches: each send resets the form
// to the default its page wrote, the echo or nothing, after the first flush (the
// composer is in the main stream), while the rendered `send.pending` keeps the
// thread on screen. A send abandoned after that flush has reset it already: its
// content had arrived, though the thread's never does.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: () => [
    { thread: Promise.resolve("t1") },
    typeText("hello"),
    navigate(
      () => ({
        flash: { values: { msg: "hello" }, issues: { msg: "too short" } },
        thread: Promise.resolve("t1"),
      }),
      undefined,
      send,
    ),
    shows("hello"),
    typeText("hello there"),
    navigate(() => ({ thread: resolveAfter("t2", 2) }), undefined, send),
    shows(""),
    typeText("unsent"),
    navigate(
      () => ({ thread: resolveAfter("t3", 3) }),
      () => "abandon",
      send,
    ),
    shows(""),
  ],
};
