import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const page = (theme: string, other: number) => ({
  $global: { theme, other, serializedGlobals: ["theme", "other"] },
});
const last = new WeakMap<Document, Element | null>();
const check = (theme: string, n: number, same = false) =>
  named(function verify(document: Document) {
    const first = document.querySelector("b");
    assert.equal(first?.className, theme);
    assert.equal(document.querySelectorAll("b").length, n);
    if (same) assert.ok(first === last.get(document));
    last.set(document, first);
  });

export const config: TestConfig = {
  patches: true,
  steps: [
    page("a", 1),
    check("a", 2),
    page("a", 2),
    check("a", 2, true),
    page("b", 2),
    check("b", 2),
    (document: Document) => document.querySelector("button")!.click(),
    check("client", 1),
    page("b", 2),
    check("b", 1),
    page("c", 3),
    check("c", 1),
    page("c", 4),
    check("c", 1, true),
  ],
};
