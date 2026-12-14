import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

// The fields as the step typed into them: a pending `<await>` detaches its body.
let msg: HTMLInputElement;
let note: HTMLInputElement;
function typeText(text: string) {
  return function type(document: Document) {
    msg = document.querySelector("[name=msg]")!;
    note = document.querySelector("[name=note]")!;
    for (const el of [msg, note]) {
      el.value = text;
      el.dispatchEvent(
        new document.defaultView!.Event("input", { bubbles: true }),
      );
    }
  };
}

function send(document: Document) {
  document.querySelector("form")!.requestSubmit();
}

function shows(value: string, kept: string) {
  return named(function assertShown() {
    assert.equal(msg.value, value);
    assert.equal(note.value, kept);
  });
}

// A form in an `<await>` body under a `@placeholder` resets after the flush settling
// that body, which put it back: the typed text gives way to the page's default, and
// the controlled field keeps what it shows. A patch stopped before that flush
// resets nothing.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: () => [
    { msg: "", note: "n1", thread: Promise.resolve("t1") },
    typeText("hello"),
    navigate(
      () => ({ msg: "", note: "n1", thread: resolveAfter("t2", 2) }),
      undefined,
      send,
    ),
    shows("", "hello"),
    typeText("unsent"),
    navigate(
      () => ({ msg: "", note: "n1", thread: resolveAfter("t3", 3) }),
      () => "abandon",
      send,
    ),
    shows("unsent", "unsent"),
  ],
};
