import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// After an action loads, the router must still let a navigation
// answer the link handler's change to the draft.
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
  document.querySelector<HTMLElement>("button.open")!.click();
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
