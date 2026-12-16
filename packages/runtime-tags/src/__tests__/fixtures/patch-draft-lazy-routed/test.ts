import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// The page's only draft loads after the router starts. Its link handler
// still changes the draft for the duration of the navigation.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: [
    { status: "ready" },
    open,
    wait,
    navigate({ status: "ready" }, undefined, follow),
    named(assertReady),
  ],
};

function open(document: Document) {
  document.querySelector("button")!.click();
}

function follow(document: Document) {
  document.querySelector("a")!.click();
}

async function assertReady(document: Document) {
  // The patch ends once its body has, some frames after its last flush applied.
  for (
    let i = 100;
    i-- && document.querySelector("p")!.textContent !== "ready";
  ) {
    await new Promise(document.defaultView!.requestAnimationFrame);
  }
  assert.equal(document.querySelector("p")!.textContent, "ready");
}
