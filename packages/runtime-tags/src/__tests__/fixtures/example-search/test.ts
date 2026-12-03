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

function restore(document: Document) {
  const window = document.defaultView!;
  window.dispatchEvent(
    new window.PageTransitionEvent("pageshow", { persisted: true }),
  );
}

const keepsTyped = named(function assertKeepsTyped(document: Document) {
  assert.equal(document.querySelector("input")!.value, "appl");
});

// Product search without patches, committing on change: the search is pending
// while its page loads, and the text typed since stays, as the latest change.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { results: Promise.resolve("all") },
    typeText("app"),
    commit,
    typeText("appl"),
    restore,
    keepsTyped,
  ],
};
