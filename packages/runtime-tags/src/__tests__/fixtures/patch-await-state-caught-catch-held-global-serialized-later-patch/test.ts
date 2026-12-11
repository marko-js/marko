import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A caught `@catch`'s body reads the `serializedGlobals` key every patch sends: it renders the
// later patch's.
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
      assert.equal(document.querySelector("b")!.textContent, "M:settled");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
