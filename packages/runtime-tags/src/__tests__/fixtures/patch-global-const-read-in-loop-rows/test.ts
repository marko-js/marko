import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    let rows = "";
    document.querySelectorAll("em").forEach((em) => (rows += em.textContent));
    assert.equal(rows, text);
  });
const unit = (unit: string) => ({
  $global: { unit, serializedGlobals: ["unit"] },
});

// Loop rows under state read the enclosing branch's `<const>` of `$global` alone: a patch changing
// the key reruns the `<const>` on the branch, whose closure reaches each row through the loop.
export const config: TestConfig = {
  patches: true,
  steps: [
    unit("km"),
    unit("mi"),
    shows("mimi"),
    click,
    click,
    unit("nm"),
    shows("nmnm"),
  ],
};
