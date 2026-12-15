import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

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
});

// A navigation replaced mid-stream passes the act it claimed to the next one: its
// abort, after that one started, ends nothing, and the next page answers it.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: () => [
    { msg: "hello", wait: Promise.resolve("a") },
    navigate(
      () => ({ msg: "hello", wait: resolveAfter("b", 2) }),
      () => "supersede",
      click,
    ),
    { msg: "echo", wait: Promise.resolve("c") },
    showsEcho,
  ],
};
