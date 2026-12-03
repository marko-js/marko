import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

const globals = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});
const shows = (text: string) =>
  named(function assertSpanText(document: Document) {
    assert.equal(document.querySelector("span")!.textContent, text);
  });

// A dynamic tag with a static name renders a child reading `$global`, which a
// later input's `$global` leaves as it was.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { promise: Promise.resolve("a"), ...globals("acme") },
    wait,
    shows("acme"),
    { promise: Promise.resolve("b"), ...globals("bmce") },
    wait,
    shows("acme"),
  ],
};
