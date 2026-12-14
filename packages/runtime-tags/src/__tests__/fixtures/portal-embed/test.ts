import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

export const config: TestConfig = {
  skip_csr: true,
  embedded: true,
  steps: [
    {},
    (d: Document) => d.body.click(),
    (d: Document) => {
      assert.equal(d.body.dataset.hit, "yes");
      d.body.removeAttribute("data-hit");
      d.getElementById("a")!.remove();
    },
    wait,
    (d: Document) => d.body.click(),
    (d: Document) => assert.equal(d.body.dataset.hit, undefined),
  ],
};
