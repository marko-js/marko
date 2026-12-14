import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    {
      $global: {
        fail: false,
        promise: resolveAfter("x", 2),
        nested: resolveAfter("y", 5),
      },
    },
    { $global: { fail: true } },
    wait,
    flush,
    wait,
    flush,
    flush,
    named(checkCatch),
  ],
};

function checkCatch(document: Document) {
  assert.equal(document.querySelector("main")!.textContent!.trim(), "caught");
  assert.equal((document.defaultView as any).M._.m, null);
}
