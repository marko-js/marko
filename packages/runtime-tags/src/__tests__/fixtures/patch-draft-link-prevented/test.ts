import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

// The frame its act is classified in, then the trailing task.
async function stay(document: Document) {
  document.querySelector<HTMLElement>("a.stay")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

function go(document: Document) {
  document.querySelector<HTMLElement>("a.go")!.click();
}

function shows(page: string) {
  return named(async function assertShown(document: Document) {
    // The patch ends once its body has, some tasks after its last flush applied.
    for (let i = 5; i--;) await new Promise(setImmediate);
    assert.equal(document.querySelector("p")!.textContent, page);
  });
}

// A link click its handler prevented doesn't navigate, so its handler's change
// ends with no answer; one that navigates holds the change until its page applied.
export const config: TestConfig = {
  patches: true,
  // A client render has no patch runtime to open the click's act.
  skip_csr: true,
  steps: [
    { page: 1 },
    stay,
    shows("1"),
    navigate({ page: 5 }, undefined, go),
    shows("5"),
  ],
};
