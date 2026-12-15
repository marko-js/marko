import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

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
      await new Promise(setImmediate);
    }
    assert.equal(button.disabled, false);
    assert.equal(document.querySelector("input")!.value, value);
  });
}

// The chat box under patches: the send's navigation claims its act, so the
// page it brings answers it and the draft shows the server's echo, or empties.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: [
    {},
    typeText("hello"),
    navigate(
      { flash: { values: { msg: "hello" }, issues: { msg: "too short" } } },
      undefined,
      send,
    ),
    shows("hello"),
    typeText("hello there"),
    navigate({}, undefined, send),
    shows(""),
  ],
};
