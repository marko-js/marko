import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// The client holds a plain value, so the body settles as its flush lands it, in the entry
// that swaps its `<try>`'s content for the `@catch`: that content's `<script>` never mounts.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, fail: false, promise: Promise.resolve("a") },
    wait,
    clickPlain,
    wait,
    navigate(slowCopy),
    wait,
    named(function neverMounted(document: Document) {
      assert.equal(document.querySelector("p")?.textContent, "plain");
      assert.equal(document.querySelector("i")?.textContent, "caught");
      assert.equal(document.querySelector("output")?.textContent, "");
    }),
  ],
};

function slowCopy() {
  return { show: true, fail: true, promise: resolveAfter("SECRET_server") };
}

function clickPlain(document: Document) {
  document.querySelector<HTMLButtonElement>("button.plain")!.click();
}
