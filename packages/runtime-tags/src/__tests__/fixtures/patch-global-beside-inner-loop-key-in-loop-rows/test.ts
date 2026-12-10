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
      .querySelectorAll("b")
      .forEach((row) => (rows += row.textContent + ";"));
    assert.equal(rows, text);
  });
const page = (x: string) => ({ $global: { x, serializedGlobals: ["x"] } });

// Rows of a loop nested in a stateful loop's rows read `$global.x` beside both keys: a patch changing
// the key reruns each inner row's read, which reads its own key and the outer row's.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a"),
    page("b"),
    shows("0.0b;0.1b;1.0b;1.1b;"),
    add,
    page("c"),
    shows("0.0c;0.1c;1.0c;1.1c;2.0c;2.1c;"),
  ],
};
