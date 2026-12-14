import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  skip_fresh_render: true,
  steps: () => [
    {
      fail: false,
      promise: Promise.resolve("a"),
      $global: { label: "a", serializedGlobals: ["label"] },
    },
    wait,
    click("button.open"),
    wait,
    navigate(() => ({
      fail: true,
      promise: Promise.resolve("SECRET_b"),
      $global: { label: "L", serializedGlobals: ["label"] },
    })),
    wait,
    navigate(() => ({
      fail: true,
      promise: Promise.resolve("SECRET_c"),
      $global: { label: "M", serializedGlobals: ["label"] },
    })),
    wait,
    click("button.settle"),
    wait,
    named(function readsTheLatestGlobal(document: Document) {
      assert.equal(document.defaultView!.effectRuns, 2);
      const rows = document.querySelectorAll("b");
      assert.equal(rows.length, 2);
      for (const row of rows) assert.equal(row.textContent, "M:settled");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
