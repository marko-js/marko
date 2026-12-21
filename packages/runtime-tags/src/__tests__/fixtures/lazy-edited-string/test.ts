import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, release, wait } from "../../utils/resolve";

export const config: TestConfig = {
  // A client render waits to mount the child until its module loads.
  skip_csr: true,
  hold_load: ["child"],
  steps: [
    { name: "Northumberland" },
    (document: Document) => document.querySelector("button")!.click(),
    flushRAF,
    release,
    wait,
    wait,
    (document: Document) => document.querySelectorAll("button")[1].click(),
    named(assertSeparateEdits),
  ],
};

function assertSeparateEdits(document: Document) {
  assert.equal(
    document.querySelectorAll("button")[1].textContent,
    "Northumberland!",
  );
}
