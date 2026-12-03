import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("a")!.click();
}

// The patch ends once its body has, a task after its last flush applied.
const showsEcho = named(async function assertAnswered(document: Document) {
  await new Promise(setImmediate);
  assert.equal(document.querySelector("p")!.textContent, "echo");
  assert.equal(document.querySelector("a")!.textContent, "send");
});

// The navigation a link's act starts claims it: its guess shows until the page
// arrives, which answers it, so the draft shows its new source.
export const config: TestConfig = {
  patches: true,
  steps: [
    { msg: "hello" },
    navigate({ msg: "echo" }, undefined, click),
    showsEcho,
  ],
};
