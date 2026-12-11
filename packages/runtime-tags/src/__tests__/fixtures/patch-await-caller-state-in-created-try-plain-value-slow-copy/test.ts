import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// As `…-in-created-try-placeholder-slow-copy`, with the client's value no promise: only the
// body's own count, which starts once the created `<try>` has its fields, holds the `@placeholder`.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: "a" },
    wait,
    navigate(slowCopy, named(placeholderShows)),
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, label: "b", promise: resolveAfter("SECRET_server") };
}

function placeholderShows(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, "loading");
  assert.equal(document.querySelector("b,p"), null);
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
