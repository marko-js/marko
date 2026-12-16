import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  steps: [
    {},
    (d: Document) => d.querySelector("button")!.click(),
    (d: Document) => assert.equal(d.querySelector("ul")!.childNodes.length, 0),
  ],
};
