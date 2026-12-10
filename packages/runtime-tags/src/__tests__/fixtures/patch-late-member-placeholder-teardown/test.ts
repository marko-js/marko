import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

let em: Element | null = null;
// A patch updates the live placeholder.
const liveUpdated = named(function assertLiveUpdated(document: Document) {
  em = document.querySelector("em");
  assert.equal(em?.textContent, "b");
});
// Once the body swaps in, the dismissed placeholder renders nothing more.
const dismissedUnchanged = named(function assertDismissedUnchanged(
  document: Document,
) {
  assert.equal(document.querySelector("em"), null);
  assert.equal(em!.textContent, "b");
});
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  skip_csr: true,
  steps: () => [
    { label: "a" },
    { label: "b" },
    liveUpdated,
    wait,
    flush,
    wait,
    { label: "c" },
    dismissedUnchanged,
  ],
};
