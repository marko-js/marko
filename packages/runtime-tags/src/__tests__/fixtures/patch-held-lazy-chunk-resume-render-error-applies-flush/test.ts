import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, throws, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// Content a lazy child renders reads a `<let>` the page changed before the child's chunk landed,
// and its render throws. The error is the app's, as on any client render: the patch that loads
// the chunk still applies.
export const config: TestConfig = {
  patches: true,
  // The page's own load of the chunk never lands; the patch loads it.
  hold_load: ["child.marko.load"],
  // A client render renders the content as the click changes it, so the click throws instead.
  skip_csr: true,
  steps: [
    { label: "a" },
    click,
    { label: "b" },
    throws(
      named(async function landTheChunk() {
        await wait();
      }),
    ),
    named(function appliesThePatch(document: Document) {
      assert.equal(document.querySelector("i")?.textContent, "b");
    }),
    click,
  ],
};
