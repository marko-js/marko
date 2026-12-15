import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

async function clickPlain(document: Document) {
  document.querySelector<HTMLElement>("a.plain")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function type(document: Document) {
  document.querySelector("button")!.click();
}

// Once the patch has ended, a few tasks later, the typed change still shows.
const keepsTyped = named(async function assertKept(document: Document) {
  for (let i = 5; i--;) await new Promise(setImmediate);
  assert.equal(document.querySelector("p")!.textContent, "typed");
});

// A link's handlers record their changes on its dispatch act only while they run:
// that act, which no patch claims, undoes its change, and a later one keeps through a patch.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: [{ q: "a" }, clickPlain, type, { q: "b" }, keepsTyped],
};
