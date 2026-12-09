import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, release, wait } from "../../utils/resolve";

// A flush names two lazy tags of a template the page reaches only through a JS module, one the
// document loaded and one whose load is in flight: it waits for that load, and debug names neither.
export const config: TestConfig = {
  patches: true,
  hold_load: ["lazy.marko.load"],
  steps: [
    { show: true, label: "a" },
    { show: true, label: "b" },
    named(function assertFlushWaits(document: Document) {
      assert.equal(document.querySelector("h2")!.textContent, "a");
    }),
    release,
    wait,
    { show: true, label: "c" },
  ],
};
