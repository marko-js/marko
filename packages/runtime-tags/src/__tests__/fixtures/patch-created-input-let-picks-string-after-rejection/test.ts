import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var __PICK_BRANCH_MOVED__: boolean | undefined;
}

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};
const shows = (text: string) =>
  named(function assertPicked(document: Document) {
    assert.equal(document.querySelector("b")?.textContent, text);
  });

function moveBranch() {
  globalThis.__PICK_BRANCH_MOVED__ = true;
}
function restoreBranch() {
  globalThis.__PICK_BRANCH_MOVED__ = false;
}

// A patch creating a `<let>` picking between string `<const>`s after one was rejected before
// any entry applied (a branch it takes as unchanged moved).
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
    restoreBranch();
    return [
      { show: false, start: true },
      moveBranch,
      { show: true, start: true },
      restoreBranch,
      { show: true, start: true },
      shows("two"),
      click,
      shows("one"),
      { show: true, start: false },
    ];
  },
};
