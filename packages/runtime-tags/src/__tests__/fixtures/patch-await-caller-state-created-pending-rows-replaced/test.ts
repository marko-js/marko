import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

const rows = (label: string) =>
  [1, 2, 3].map((n) => ({ id: label + n, label }));

// Three patches each replace every keyed row of a body the client's promise holds detached:
// as the promise settles, the last patch's rows show, and only they mount.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, items: rows("a"), promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, items: rows("a"), promise: Promise.resolve("SECRET_first") },
    wait,
    { show: true, items: rows("b"), promise: Promise.resolve("SECRET_second") },
    wait,
    { show: true, items: rows("c"), promise: Promise.resolve("SECRET_third") },
    wait,
    clickSettle,
    wait,
    named(function showsTheLastRows(document: Document) {
      assert.deepEqual(
        Array.from(document.querySelectorAll("p"), (p) => p.textContent),
        ["c:settled", "c:settled", "c:settled"],
      );
      assert.equal(document.querySelector("output")?.textContent, "ccc");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
