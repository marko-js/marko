import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A server `<if>` a patch creates, holding a client-settled body: a later patch re-sends it.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => [
    {
      show: false,
      promise: Promise.resolve("a"),
      $global: { label: "a", serializedGlobals: ["label"] },
    },
    wait,
    click("button.open"),
    wait,
    navigate(() => ({
      show: true,
      promise: Promise.resolve("SECRET_b"),
      $global: { label: "L", serializedGlobals: ["label"] },
    })),
    wait,
    navigate(() => ({
      show: true,
      promise: Promise.resolve("SECRET_c"),
      $global: { label: "M", serializedGlobals: ["label"] },
    })),
    wait,
    click("button.settle"),
    wait,
    named(function showsLatest(document: Document) {
      assert.equal(document.querySelector("b")!.textContent, "M:settled");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
