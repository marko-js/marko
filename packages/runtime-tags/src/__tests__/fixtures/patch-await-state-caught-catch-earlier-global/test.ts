import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// Only the navigation before the catch serializes the label. Its value predates the body.
export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, promise: Promise.resolve("a"), $global: { label: "a" } },
    wait,
    navigate(() => ({
      fail: false,
      promise: Promise.resolve("a"),
      $global: { label: "before", serializedGlobals: ["label"] },
    })),
    wait,
    click("button.open"),
    wait,
    navigate(() => ({
      fail: true,
      promise: Promise.resolve("SECRET_b"),
      $global: { label: "L" },
    })),
    wait,
    navigate(() => ({
      fail: true,
      promise: Promise.resolve("SECRET_c"),
      $global: { label: "M" },
    })),
    wait,
    click("button.settle"),
    wait,
    named(function keepsTheCreatingPatchsGlobal(document: Document) {
      assert.equal(document.querySelector("b")!.textContent, "L:settled");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
