import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("a")!.click();
}

async function stillGoing(document: Document) {
  await new Promise(document.defaultView!.requestAnimationFrame);
  assert.equal(document.querySelector("a")!.textContent, "going");
}

const idle = named(async function assertIdle(document: Document) {
  // The patch ends once its body has, some tasks after its last flush applied.
  const link = document.querySelector("a")!;
  for (let i = 100; i-- && link.textContent !== "idle";) {
    await new Promise(document.defaultView!.requestAnimationFrame);
  }
  assert.equal(link.textContent, "idle");
});

// An action alone on a patch page: the navigation its link starts claims its
// act, which stays pending through the frames until the page's end.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => [
    { wait: Promise.resolve("a") },
    navigate(() => ({ wait: resolveAfter("b", 2) }), stillGoing, click),
    idle,
  ],
};
