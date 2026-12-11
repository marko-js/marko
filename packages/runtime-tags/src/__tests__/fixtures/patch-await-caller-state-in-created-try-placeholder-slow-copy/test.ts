import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A `<try>` the flush creates shows its `@placeholder` until the flush where the server's
// copy settles creates the `<await>` body, though the client settled its promise long before.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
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
