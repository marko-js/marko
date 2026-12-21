import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const wraps = (tag: string) =>
  named(function assertParent(document: Document) {
    assert.equal(document.querySelector("em")!.parentElement!.tagName, tag);
  });
const p = (p: boolean) => ({ $global: { p, serializedGlobals: ["p"] } });

// The template loads for unrelated state, and picks a tag by `$global.p` in structure a patch writes:
// the patch renders the choice, `Wrap` from its shell, so the client keeps no renderer for it.
export const config: TestConfig = {
  patches: true,
  steps: [p(false), p(true), wraps("P"), p(false), wraps("DIV")],
};
