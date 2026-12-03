import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("a")!.click();
}

const showsEcho = named(async function assertAnswered(document: Document) {
  // The patch ends once its body has, some tasks after its last flush applied.
  for (
    let i = 100;
    i-- && document.querySelector("a")!.textContent !== "send";
  ) {
    await new Promise(setImmediate);
  }
  assert.equal(document.querySelector("p")!.textContent, "echo");
  assert.equal(document.querySelector("a")!.textContent, "send");
});

// An action in a branch a patch creates works as one the document rendered.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, msg: "hello" },
    { show: true, msg: "hello" },
    navigate({ show: true, msg: "echo" }, undefined, click),
    showsEcho,
  ],
};
