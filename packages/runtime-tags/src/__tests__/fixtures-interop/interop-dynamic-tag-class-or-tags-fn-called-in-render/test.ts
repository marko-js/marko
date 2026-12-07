import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const press = (d: Document) => d.querySelector("button")!.click();

// A dynamic tag's name may be a Class API template, which no params tree describes: it
// hands on the element getter a function returns while rendering, so the page registers it.
export const config: TestConfig = {
  steps: [
    { useClass: true },
    press,
    named(function assertKept(d: Document) {
      assert.equal(d.querySelector("div")!.textContent, "kept");
    }),
  ],
};
