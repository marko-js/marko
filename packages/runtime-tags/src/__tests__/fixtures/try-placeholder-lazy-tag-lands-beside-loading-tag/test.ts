import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, wait } from "../../utils/resolve";

// Two lazy tags count on one `@placeholder`: once the first has landed it stays up for the
// second, whose load a click starts, and ends as that one lands.
export const config: TestConfig = {
  delay_load: ["first", "second"],
  steps: [
    {},
    show,
    flushRAF,
    wait,
    named(stillLoading),
    load,
    wait,
    named(showsBoth),
  ],
  // A resumed page lands each module inside the step that starts its load.
  equivalent: false,
};

function show(document: Document) {
  document.querySelector<HTMLButtonElement>("#show")!.click();
}

function stillLoading(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, "loading");
}

function load(document: Document) {
  document.querySelector<HTMLButtonElement>("#load")!.click();
}

function showsBoth(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, undefined);
  assert.equal(document.querySelector(".first")?.textContent, "first");
  assert.equal(document.querySelector(".second")?.textContent, "second");
}
