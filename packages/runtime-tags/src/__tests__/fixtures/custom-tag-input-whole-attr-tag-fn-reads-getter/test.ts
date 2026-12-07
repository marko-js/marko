import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// A known tag's child reads its input whole, and the function comes in an attribute
// tag, which is not linked: the element getter it takes as a value stays registered.
export const config: TestConfig = {
  steps: [
    {},
    press,
    named(function assertPressed(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "pressed");
    }),
  ],
};
