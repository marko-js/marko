import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const page = (brand: string, label: string) => ({
  label,
  $global: { brand, unit: brand + "km", serializedGlobals: ["brand", "unit"] },
});
const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// A branch script reading two `$global` keys and an input its `<if>` closure passes: a patch
// changing both keys and the input runs it once, as one changing either does.
export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: [
    page("a", "1"),
    page("b", "2"),
    page("c", "2"),
    page("c", "3"),
    effectRuns(4),
  ],
};
