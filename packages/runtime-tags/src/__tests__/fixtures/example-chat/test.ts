import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// The chat box without patches: no router answers its submit, so its act ends in the
// frame with no answer, and the field keeps the text sent, as a native form's does.
export const config: TestConfig = {
  steps: [
    {},
    typeText("hello"),
    send,
    typeText("how"),
    named(assertKeepsTyped),
  ],
};

function typeText(text: string) {
  return function type(document: Document) {
    const input = document.querySelector("input")!;
    input.value = text;
    input.dispatchEvent(
      new document.defaultView!.Event("input", { bubbles: true }),
    );
  };
}

// The render waits for the frame, after the browser read the form: the request
// carries the text and the enabled button.
async function send(document: Document) {
  const form = document.querySelector("form")!;
  let sent: string | undefined;
  form.addEventListener("submit", () => {
    sent = new document.defaultView!.FormData(form).get("msg") as string;
  });
  form.requestSubmit();
  await Promise.resolve();
  assert.equal(sent, "hello");
  assert.equal(document.querySelector("button")!.disabled, false);
  // The frame, where its act ends unclaimed, then the scheduler's trailing task.
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

function assertKeepsTyped(document: Document) {
  assert.equal(document.querySelector("input")!.value, "how");
}
