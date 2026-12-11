import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A flush creates an `<if>` in a live `<try>`: its `@placeholder` shows until the flush
// creating the `<await>` body lands, and later patches hide and create the `<if>` again.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy, named(placeholderShows)),
    wait,
    { show: false, label: "c", promise: Promise.resolve("SECRET_hidden") },
    wait,
    { show: true, label: "d", promise: Promise.resolve("SECRET_again") },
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
