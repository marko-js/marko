import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

// The navigation a link's act starts claims it: its change shows until the page
// arrives, which answers it, so the draft shows its new source.
export const config: TestConfig = {
  patches: true,
  steps: [
    { msg: "hello" },
    navigate({ msg: "echo" }, undefined, click),
    named(assertAnswered),
  ],
};

function click(document: Document) {
  document.querySelector("a")!.click();
}

async function assertAnswered(document: Document) {
  // The patch ends once its body has, some tasks after its last flush applied.
  for (
    let i = 100;
    i-- && document.querySelector("a")!.textContent !== "send";
  ) {
    await new Promise(setImmediate);
  }
  assert.equal(document.querySelector("p")!.textContent, "echo");
  assert.equal(document.querySelector("a")!.textContent, "send");
}
