import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// One of a dynamic tag's two templates reads a function through a rest of its input and
// keeps the element getter it returns while rendering, so the page registers the getter.
export const config: TestConfig = {
  steps: [
    { keep: true },
    press,
    named(function assertKept(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "kept");
    }),
  ],
};
