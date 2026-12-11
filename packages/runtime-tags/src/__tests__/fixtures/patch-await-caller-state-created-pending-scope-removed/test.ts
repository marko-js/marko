import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// The client removes the branch around a created `<await>` whose body its pending promise
// holds detached: the promise settling after shows nothing and mounts nothing.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, promise: Promise.resolve("SECRET_server") },
    wait,
    clickDrop,
    wait,
    clickSettle,
    wait,
    named(function nothingMounted(document: Document) {
      assert.equal(document.querySelector("p"), null);
      assert.equal(document.querySelector("output")?.textContent, "");
    }),
  ],
};

function clickDrop(document: Document) {
  document.querySelector<HTMLButtonElement>("button.drop")!.click();
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
