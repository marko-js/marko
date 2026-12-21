import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    let rows = "";
    document.querySelectorAll("em").forEach((em) => (rows += em.textContent));
    assert.equal(rows, text);
  });
const brand = (brand: string, late?: boolean) => ({
  late,
  $global: { brand, serializedGlobals: ["brand"] },
});

// A patch creates a `@catch` whose loop rows read `$global` beside a stable `<const>` of the catch
// body: a later patch changing the key reruns the read on each row, whose owner is that body.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: [
    brand("p"),
    brand("p", true),
    brand("q", true),
    shows("qkmqkm"),
    brand("r", true),
    shows("rkmrkm"),
  ],
};
