import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// The patch ends once its body has, a task after its last flush applied.
const showsEcho = named(async function assertAnswered(document: Document) {
  await new Promise(setImmediate);
  assert.equal(document.querySelector("p")!.textContent, "echo");
  assert.equal(document.querySelector("a")!.textContent, "send");
});

// An act held for its link's navigation is claimed by the next `patch()`, as a
// router that starts it after the dispatch does, and ends with that patch.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: [{ msg: "hello" }, click, { msg: "echo" }, showsEcho],
};
