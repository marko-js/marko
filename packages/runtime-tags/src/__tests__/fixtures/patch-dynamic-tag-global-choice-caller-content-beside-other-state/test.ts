import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const wraps = (tag: string) =>
  named(function assertParent(document: Document) {
    assert.equal(document.querySelector("em")!.parentElement!.tagName, tag);
  });
const p = (p: boolean) => ({ $global: { p, serializedGlobals: ["p"] } });

// The template loads for unrelated state and passes content to a child that picks its tag by
// `$global.p`: a patch renders the choice and the content from shells, so the client keeps neither.
export const config: TestConfig = {
  patches: true,
  steps: [p(false), p(true), wraps("P"), p(false), wraps("DIV")],
};
