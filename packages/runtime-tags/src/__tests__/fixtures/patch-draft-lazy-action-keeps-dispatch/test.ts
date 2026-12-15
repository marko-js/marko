import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

function open(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}

function follow(document: Document) {
  document.querySelector("a")!.click();
}

const ready = named(async function assertReady(document: Document) {
  // The patch ends once its body has, some frames after its last flush applied.
  for (
    let i = 100;
    i-- && document.querySelector("p")!.textContent !== "ready";
  ) {
    await new Promise(document.defaultView!.requestAnimationFrame);
  }
  assert.equal(document.querySelector("p")!.textContent, "ready");
});

// An `<action>` whose module loads after the router installed its dispatch acts
// leaves them in place: the link's plain handler still changes the draft in the
// navigation's act, which its page answers.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: [
    { status: "ready" },
    open,
    wait,
    navigate({ status: "ready" }, undefined, follow),
    ready,
  ],
};
