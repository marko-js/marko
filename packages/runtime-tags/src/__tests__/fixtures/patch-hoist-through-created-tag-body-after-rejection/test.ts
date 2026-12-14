import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var __PATCH_HOIST_REJECTS__: boolean | undefined;
}

// A patch creating rows is rejected before any entry applies and the page stays: the next
// patch creates them, and a hoist reads through each row's tag body.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => {
    globalThis.__PATCH_HOIST_REJECTS__ = false;
    return [
      { rows: [{ id: "x", items: [{ id: "a", label: "A1" }] }] },
      changeUnwatchedBranch,
      {
        rows: [
          { id: "w", items: [{ id: "c", label: "C2" }] },
          { id: "x", items: [{ id: "a", label: "A2" }] },
        ],
      },
      restoreUnwatchedBranch,
      {
        rows: [
          { id: "w", items: [{ id: "c", label: "C3" }] },
          { id: "x", items: [{ id: "a", label: "A3" }] },
        ],
      },
      click,
      assertRead,
    ];
  },
};

// A patch takes the `<if>`'s condition as unchanged: one rendered with the other branch is rejected.
const changeUnwatchedBranch = named(function changeUnwatchedBranch() {
  globalThis.__PATCH_HOIST_REJECTS__ = true;
});

const restoreUnwatchedBranch = named(function restoreUnwatchedBranch() {
  globalThis.__PATCH_HOIST_REJECTS__ = false;
});

const assertRead = named(function assertRead(document: Document) {
  assert.equal(document.querySelector("button")!.textContent, "w:C3,x:A3");
});

function click(document: Document) {
  document.querySelector("button")!.click();
}
