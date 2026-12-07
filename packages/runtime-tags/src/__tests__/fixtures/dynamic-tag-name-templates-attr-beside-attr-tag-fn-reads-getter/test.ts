import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// An attribute beside an attribute tag links on its own: the element getter the
// attribute's function takes as a value registers no getter.
export const config: TestConfig = {
  steps: [
    { show: true },
    press,
    named(function assertPressed(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "pressed");
    }),
  ],
};
