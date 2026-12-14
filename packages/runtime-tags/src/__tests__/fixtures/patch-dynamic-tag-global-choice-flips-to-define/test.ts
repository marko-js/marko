import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const wraps = (tag: string) =>
  named(function assertWrapper(document: Document) {
    assert.equal(document.querySelector("em")!.parentElement!.tagName, tag);
  });
const p = (p: boolean) => ({ $global: { p, serializedGlobals: ["p"] } });

// A child under state picks its tag by `$global.p ? "p" : Wrap`, `Wrap` a `<define>` of its own: a
// patch flipping the key back has the client rerun the choice and render `Wrap` there.
export const config: TestConfig = {
  patches: true,
  steps: [
    p(false),
    p(true),
    wraps("P"),
    p(false),
    wraps("DIV"),
    click,
    click,
    p(true),
    wraps("P"),
    p(false),
    wraps("DIV"),
  ],
};
