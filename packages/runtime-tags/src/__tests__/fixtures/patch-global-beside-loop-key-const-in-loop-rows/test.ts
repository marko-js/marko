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
const page = (x: string) => ({ $global: { x, serializedGlobals: ["x"] } });

// Rows of a stateful loop read `$global.x` beside a `<const>` of their key: a patch changing the
// key reruns each row's read, which reads the `<const>`, as a row the client adds does.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("a"),
    page("b"),
    shows("0?:b;1?:b;"),
    add,
    page("c"),
    shows("0?:c;1?:c;2?:c;"),
  ],
};
