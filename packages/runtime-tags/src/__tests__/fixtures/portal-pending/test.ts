import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { wait, flush } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    {},
    flush,
    wait,
    (d: Document) => assert.equal(d.body.dataset.mode, "ready"),
  ],
};
