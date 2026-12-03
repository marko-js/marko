import type { TestConfig } from "../../main.test";

function type(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "hello";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

async function send(document: Document) {
  document.querySelector<HTMLElement>("form button")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function changeSource(document: Document) {
  document.querySelector<HTMLElement>("button.source")!.click();
}

// An act no answer reaches (a prevented submit) undoes its change: back to the
// change made before it, else to following the source.
export const config: TestConfig = {
  steps: [{}, send, changeSource, type, send, changeSource],
};
