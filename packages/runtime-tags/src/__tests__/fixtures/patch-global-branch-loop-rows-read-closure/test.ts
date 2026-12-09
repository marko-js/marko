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

// An `<if>` on `$global` under state holds loop rows reading a stable `<const>` of the branch around
// it: a patch flipping the key has the client create the branch, linking it to the scope above.
export const config: TestConfig = {
  patches: true,
  steps: [
    flag(true),
    flag(false),
    shows(""),
    flag(true),
    shows("kmkm"),
    click,
    click,
    flag(false),
    shows(""),
    flag(true),
    shows("kmkm"),
  ],
};
