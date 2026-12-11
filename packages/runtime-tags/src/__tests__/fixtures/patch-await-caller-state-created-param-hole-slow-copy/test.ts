import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates renders a server param beside its value, which the client has
// settled: it shows once the flush where the server's copy settles has created it.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy, named(bodyAwaitsItsFlush)),
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, label: "b", promise: resolveAfter("SECRET_server") };
}

function bodyAwaitsItsFlush(document: Document) {
  assert.equal(document.querySelector("p"), null);
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
