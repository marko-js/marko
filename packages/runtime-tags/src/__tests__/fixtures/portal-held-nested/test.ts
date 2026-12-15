import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    {},
    flush,
    flush,
    wait,
    ({ body }: Document) => {
      assert.equal(body.dataset.phase, "early");
      assert.equal(body.querySelector("p + em")!.textContent, "nested");
    },
  ],
};
