import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { lastResponse } from "../../utils/patch-response";
import { named } from "../../utils/resolve";

// A missing chunk rejects its flush. The document can stay in the
// browser history and later receive another patch.
export const config: TestConfig = {
  // Debug intentionally logs the load-failure diagnostic optimize cannot.
  skip_parity: true,
  patches: true,
  equivalent: false,
  expect_rejection: true,
  reject_load: ["child.mjs"],
  stay_on_rejection: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "a" },
    named(assertStopped),
    { show: false, label: "b" },
  ],
};

function assertStopped(document: Document) {
  if ("patch" in document.defaultView!)
    assert.equal(lastResponse(document).length, 0);
}
