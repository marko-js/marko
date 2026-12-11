import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// The client's promise rejects while it holds a created `<await>` body detached: the page's
// `@catch` shows, and nothing in the body mounts.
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
    clickFail,
    wait,
    named(function showsThePagesCatch(document: Document) {
      assert.equal(document.querySelector("em")?.textContent, "no");
      assert.equal(document.querySelector("p"), null);
      assert.equal(document.querySelector("output")?.textContent, "");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickFail(document: Document) {
  document.querySelector<HTMLButtonElement>("button.fail")!.click();
}
