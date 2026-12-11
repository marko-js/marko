import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A caught try keeps the error it caught: a later patch's slow server-filled `<await>` in its
// `@catch`, of a promise its error picks, changes nothing there.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, label: "a" },
    navigate(() => ({ fail: true, label: "L" })),
    wait,
    navigate(() => ({ fail: true, label: "M" })),
    wait,
    wait,
    named(function keepsTheCaughtError(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "L");
      assert.equal(document.querySelector("b")!.textContent, "L:l");
    }),
  ],
};
