import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// A created body awaiting the server's value under a `@placeholder` holds an `<await>` of a
// client promise still pending: the placeholder stays up until that promise settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), inner: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    {
      show: true,
      promise: Promise.resolve("b"),
      inner: Promise.resolve("SECRET_inner"),
    },
    wait,
    named(function stillLoading(document: Document) {
      assert.equal(document.querySelector("em")?.textContent, "loading");
      assert.equal(document.querySelector("output"), null);
    }),
    clickSettle,
    wait,
    named(function mountedOnce(document: Document) {
      assert.equal(document.querySelector("em"), null);
      assert.equal(
        document.querySelector("button.inc")?.textContent,
        "settled:1",
      );
      assert.equal(document.querySelector("output")?.textContent, "mounted");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
