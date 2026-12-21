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
const flag = (flag: boolean) => ({
  $global: { flag, serializedGlobals: ["flag"] },
});

// The same `<if>` holds content passed to a tag, reading the `<const>`: the client creates the
// branch and the content's scope below it.
export const config: TestConfig = {
  patches: true,
  steps: [
    flag(true),
    flag(false),
    shows(""),
    flag(true),
    shows("km"),
    click,
    click,
    flag(false),
    shows(""),
    flag(true),
    shows("km"),
  ],
};
