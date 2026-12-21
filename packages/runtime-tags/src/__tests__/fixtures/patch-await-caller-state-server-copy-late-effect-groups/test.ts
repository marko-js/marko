import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, resolveAfter, wait } from "../../utils/resolve";

// A body whose copy settles late reads the value (a `<define>` param's group and the caller
// state's) in an effect: the client's render runs it, and the settled copy writes nothing.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: resolveAfter("c") },
    wait,
    named(ran),
    clickSwap,
    wait,
    named(ran),
  ],
};

function ran(document: Document) {
  const text = document.querySelector("p")!.textContent;
  assert.equal(document.body.dataset.v, text);
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
