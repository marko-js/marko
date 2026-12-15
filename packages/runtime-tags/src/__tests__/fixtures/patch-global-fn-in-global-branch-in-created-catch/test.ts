import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    let ems = "";
    document
      .querySelectorAll("em")
      .forEach((em) => (ems += em.textContent + ";"));
    assert.equal(ems, text);
  });
const step = (
  early: boolean,
  brand: string,
  unit: string,
  show: boolean,
  rows: number,
) => ({
  early,
  $global: {
    brand,
    unit,
    show,
    list: Array.from({ length: rows }, (_, i) => i),
    serializedGlobals: ["brand", "unit", "show", "list"],
  },
});

// A patch creates a `@catch` whose `<if=$global.show>` passes a child a function reading a
// `<const>` of `$global`: later patches flip the branch and change both keys.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(false, "p", "km", true, 1),
    step(true, "q", "km", true, 1),
    shows("qkm;"),
    step(true, "r", "km", true, 1),
    shows("rkm;"),
    step(true, "r", "mi", false, 0),
    shows(""),
    step(true, "s", "mi", true, 0),
    shows("smi;"),
    step(true, "s", "ft", true, 0),
    shows("sft;"),
  ],
};
