import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [
    {},
    (d: Document) =>
      assert.equal(d.getElementById("a")!.textContent, "onetwothree"),
  ],
};
