import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, release, wait } from "../../utils/resolve";

// A flush reveals a lazy tag of a template the page reaches only through a JS module, which the
// document never loaded: it waits, also once the load the page has lands, until the next response.
export const config: TestConfig = {
  patches: true,
  // A held load leaves the run not awaiting the patch, which never applies.
  hold_load: ["other"],
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    release,
    wait,
    named(function assertFlushWaits(document: Document) {
      assert.equal(document.querySelector(".lazy"), null);
      assert.equal(document.querySelector("h2")!.textContent, "a");
    }),
    { show: false, label: "c" },
  ],
};
