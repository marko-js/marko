import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

const globals = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});
const shows = (text: string) =>
  named(function assertParagraphText(document: Document) {
    assert.equal(document.querySelector("p")!.textContent, text);
  });

// The body reads `$global` beside the value, and a later input's promise and
// `$global` leave it as it was.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { promise: Promise.resolve("a"), ...globals("acme") },
    wait,
    shows("acme:a"),
    { promise: Promise.resolve("b"), ...globals("bmce") },
    wait,
    shows("acme:a"),
  ],
};
