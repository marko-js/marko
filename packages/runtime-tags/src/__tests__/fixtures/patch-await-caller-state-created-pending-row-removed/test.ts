import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// A later patch removes a row inside a body an earlier flush created, while the client's
// promise still holds the body detached: only the row left mounts its `<script>`.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, items: ["a", "b"], promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, items: ["a", "b"], promise: Promise.resolve("SECRET_first") },
    wait,
    { show: true, items: ["a"], promise: Promise.resolve("SECRET_second") },
    wait,
    clickSettle,
    wait,
    named(function mountsTheRowLeft(document: Document) {
      assert.equal(document.querySelector("p")?.textContent, "settled");
      assert.equal(document.querySelector("output")?.textContent, "a");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
