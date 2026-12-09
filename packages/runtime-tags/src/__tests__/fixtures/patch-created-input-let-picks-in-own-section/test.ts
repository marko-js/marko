import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};
const shows = (pick: string, sum: string) =>
  named(function assertPicked(document: Document) {
    assert.equal(document.querySelector("b")?.textContent, pick);
    assert.equal(document.querySelector("i")?.textContent, sum);
  });

// A `<let>` picking between `<const>` strings and between functions, rendered in its own
// section, where the patch writes each hole: the created scope's setup still derives both.
// The document's scope resumes first, and a click flips it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, start: true },
    click,
    shows("one", "11"),
    { show: false, start: true },
    { show: true, start: true },
    shows("two", "12"),
    click,
    shows("one", "11"),
  ],
};
