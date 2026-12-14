import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flushRAF, named } from "../../utils/resolve";

function type(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "typed";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

const showsPage = named(function assertShown(document: Document) {
  const input = document.querySelector("input")!;
  assert.equal(input.value, "c");
  assert.equal(input.defaultValue, "a");
});

// A field the page sets through its change handler shows each page's value and keeps
// its default, and a patch calls no handler: only the user's typing logs.
export const config: TestConfig = {
  patches: true,
  steps: [
    { q: "a" },
    type,
    { q: "b" },
    flushRAF,
    { q: "c" },
    flushRAF,
    showsPage,
  ],
};
