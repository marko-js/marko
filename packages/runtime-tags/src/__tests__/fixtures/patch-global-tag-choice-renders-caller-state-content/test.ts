import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    const em = document.querySelector("em");
    assert.equal(
      em ? em.parentElement!.tagName + ">" + em.textContent : "",
      text,
    );
  });
const p = (p: boolean) => ({ $global: { p, serializedGlobals: ["p"] } });

// A tag `$global.p` picks renders the content its caller's `<let>` picks, at the root: a patch
// flipping the key renders the tag, and the client renders the content, reading it from the page.
export const config: TestConfig = {
  patches: true,
  steps: [
    p(false),
    shows("DIV>a"),
    p(true),
    shows("P>a"),
    toggle,
    shows("P>b"),
    p(false),
    shows("DIV>b"),
    toggle,
    shows("DIV>a"),
    p(true),
    shows("P>a"),
  ],
};
