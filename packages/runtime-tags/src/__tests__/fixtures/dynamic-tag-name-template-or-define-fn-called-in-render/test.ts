import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// A dynamic tag's name may be a template or a `<define>` that keeps the element getter a
// function returns while rendering: no template list says who reads it, so it registers.
export const config: TestConfig = {
  steps: [
    { keep: true },
    press,
    named(function assertKept(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "kept");
    }),
  ],
};
