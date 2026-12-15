import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

declare global {
  var __PATCH_ACTION_REJECT__: boolean | undefined;
}

function next(document: Document) {
  document.querySelector("a")!.click();
}

const settled = named(async function settled(document: Document) {
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
  assert.equal(document.querySelector("a")!.textContent, "ready 1");
});

// A rejected flush drops the queued effects. The action still ends if the page stays.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs why the unchanged branch no longer matches.
  skip_parity: true,
  // A client render has no patch to reject.
  skip_csr: true,
  steps: () => {
    globalThis.__PATCH_ACTION_REJECT__ = false;
    return [
      { title: "first" },
      navigate(
        () => {
          globalThis.__PATCH_ACTION_REJECT__ = true;
          return { title: "second" };
        },
        undefined,
        next,
      ),
      settled,
    ];
  },
};
