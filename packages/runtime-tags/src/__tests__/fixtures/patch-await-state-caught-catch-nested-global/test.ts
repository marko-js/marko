import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// The inner body arrives with the outer patch. Its global changed before either body settled.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  skip_fresh_render: true,
  steps: () => [
    {
      fail: false,
      label: "a",
      $global: { label: "a", serializedGlobals: ["label"] },
      promise: Promise.resolve("a"),
    },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      fail: true,
      label: "L",
      $global: { label: "L", serializedGlobals: ["label"] },
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      fail: true,
      label: "M",
      $global: { label: "M", serializedGlobals: ["label"] },
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    clickSettle,
    wait,
    named(function showsInner(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "M:M:settled");
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
