import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// A dynamic tag's template calls a function while rendering and keeps the element getter
// it returns for a handler, so the page registers the getter.
export const config: TestConfig = {
  steps: [
    { show: true },
    press,
    named(function assertPressed(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "pressed");
    }),
  ],
};
