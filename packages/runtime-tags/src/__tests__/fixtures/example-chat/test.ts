import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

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
// carries the text and the enabled button, then the field empties as it sends.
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
  // The frame, then the scheduler's trailing task, where its act is classified.
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

function restore(document: Document) {
  const window = document.defaultView!;
  window.dispatchEvent(
    new window.PageTransitionEvent("pageshow", { persisted: true }),
  );
}

const keepsHow = named(function assertKeepsTyped(document: Document) {
  assert.equal(document.querySelector("input")!.value, "how");
});

// The chat box without patches: sending empties it while the page loads, and
// text typed meanwhile is the latest change, so a back/forward restore keeps it.
export const config: TestConfig = {
  steps: [{}, typeText("hello"), send, typeText("how"), restore, keepsHow],
};
