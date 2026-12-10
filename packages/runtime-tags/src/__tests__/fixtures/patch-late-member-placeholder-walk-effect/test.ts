import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";
// A patch shows the `<if>` in a live placeholder: its effect runs while the placeholder is live.
const effectRan = named(function assertEffectRan(document: Document) {
  assert.ok(document.querySelector("main b"), "placeholder shows <b>");
  assert.equal(document.querySelector("main")!.dataset.ph, "1");
});
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  skip_csr: true,
  steps: () => [
    { flag: false, outer: resolveAfter("hi", 5) },
    { flag: true, outer: resolveAfter("hi", 5) },
    effectRan,
    wait,
    flush,
    wait,
  ],
};
