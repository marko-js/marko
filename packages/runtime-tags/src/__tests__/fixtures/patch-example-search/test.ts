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

function typeAndCommit(document: Document) {
  typeText("app")(document);
  document
    .querySelector("input")!
    .dispatchEvent(
      new document.defaultView!.Event("change", { bubbles: true }),
    );
}

const keepsTyped = named(async function assertKeepsTyped(document: Document) {
  // The patch ends once its body has, some tasks after its last flush applied.
  const p = document.querySelector("p")!;
  for (let i = 100; i-- && p.className;) {
    await new Promise(setImmediate);
  }
  assert.equal(p.className, "");
  assert.equal(p.textContent, "Results for: app");
  assert.equal(document.querySelector("input")!.value, "appl");
});

// Product search under patches: the submit's navigation claims the search act.
// Text typed while its page streams is the latest change, so it stays, over
// the results for what was submitted.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: () => [
    { results: Promise.resolve("all") },
    navigate(
      () => ({ q: "app", results: resolveAfter("app results", 2) }),
      typeText("appl"),
      typeAndCommit,
    ),
    keepsTyped,
  ],
};
