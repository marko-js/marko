import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// A known tag's child reads its input whole and keeps the element getter a function in it
// returns while rendering, so the page registers the getter.
export const config: TestConfig = {
  steps: [
    {},
    press,
    named(function assertPressed(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "pressed");
    }),
  ],
};
