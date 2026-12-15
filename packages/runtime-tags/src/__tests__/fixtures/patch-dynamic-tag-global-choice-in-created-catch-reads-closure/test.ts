import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const wraps = (tag: string) =>
  named(function assertParent(document: Document) {
    const em = document.querySelector("em")!;
    assert.equal(em.parentElement!.tagName, tag);
    if (tag === "DIV") {
      assert.equal(em.parentElement!.getAttribute("data-label"), "early!");
    }
  });
const step = (early: boolean, p: boolean) => ({
  early,
  $global: { p, serializedGlobals: ["p"] },
});

// A patch creates a `@catch` picking a tag by `$global.p`, between `"p"` and a `<define>` reading a
// `<const>` of the error: a later patch flipping the key reruns the choice in the created scope.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(false, false),
    step(true, false),
    wraps("DIV"),
    step(true, true),
    wraps("P"),
    step(true, false),
    wraps("DIV"),
  ],
};
