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

async function commit(document: Document) {
  document
    .querySelector("input")!
    .dispatchEvent(
      new document.defaultView!.Event("change", { bubbles: true }),
    );
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

const keepsTyped = named(function assertKeepsTyped(document: Document) {
  assert.equal(document.querySelector("input")!.value, "appl");
});

// Product search without patches, committing on change: no router answers it, so the
// search's act ends in its frame, and the text typed since stays.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { results: Promise.resolve("all") },
    typeText("app"),
    commit,
    typeText("appl"),
    keepsTyped,
  ],
};
