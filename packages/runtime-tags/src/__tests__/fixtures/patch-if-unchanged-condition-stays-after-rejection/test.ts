import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var __PATCH_BRANCH_STAYS__: boolean | undefined;
}

// A patch changing a branch whose condition it takes as unchanged is rejected before any entry
// applies, so a page that stays is as it was: the next patch is rejected too, and it keeps its branch.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // The page stays, so the steps after the rejection run.
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  // A client render reads its own copy of the global, so it has nothing to compare.
  skip_csr: true,
  steps: () => {
    globalThis.__PATCH_BRANCH_STAYS__ = false;
    return [
      { title: "a" },
      () => {
        globalThis.__PATCH_BRANCH_STAYS__ = true;
      },
      { title: "b" },
      { title: "c" },
      named(function keepsItsBranch(document: Document) {
        assert.equal(document.querySelector("main i")?.textContent, "a");
        assert.equal(document.querySelector("main b"), null);
      }),
    ];
  },
};
