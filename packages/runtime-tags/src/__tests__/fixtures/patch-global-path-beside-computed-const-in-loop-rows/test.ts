import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const add = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};
const shows = (text: string) =>
  named(function assertRows(document: Document) {
    let rows = "";
    document
      .querySelectorAll("li")
      .forEach((row) => (rows += row.textContent + ";"));
    assert.equal(rows, text);
  });
const page = (y: string) => ({
  $global: { x: { y }, serializedGlobals: ["x"] },
});

// Rows of a stateful loop read the member `$global.x.y` beside a computed `<const>` of the row:
// a patch changing the member reruns each row's read, keyed as its join with the `<const>`.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a"),
    page("b"),
    shows("2:b;2:b;"),
    add,
    page("c"),
    shows("2:c;2:c;2:c;"),
  ],
};
