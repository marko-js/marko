import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// A function a dynamic tag passes in an attribute tag is not linked to the templates'
// inputs, so the element getter it takes as a value stays registered, as without the link.
export const config: TestConfig = {
  steps: [
    { show: true },
    press,
    named(function assertPressed(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "pressed");
    }),
  ],
};
