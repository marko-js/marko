import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The branch is gone before the client settles. Its script never mounts.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, flag: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, flag: false, promise: Promise.resolve("SECRET_first") },
    wait,
    { show: true, flag: true, promise: Promise.resolve("SECRET_second") },
    wait,
    { show: true, flag: false, promise: Promise.resolve("SECRET_third") },
    wait,
    clickSettle,
    wait,
    (document: Document) =>
      assert.equal(document.querySelector("output")!.textContent, ""),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
