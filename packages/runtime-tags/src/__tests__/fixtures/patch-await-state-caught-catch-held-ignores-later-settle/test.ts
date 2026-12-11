import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A caught try keeps the error it caught: a later patch's slow server copy leaves the body, which
// renders after it, showing that error.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    click("button.open"),
    wait,
    navigate(() => ({
      fail: true,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      fail: true,
      label: "M",
      promise: resolveAfter("SECRET_c"),
    })),
    wait,
    click("button.settle"),
    wait,
    named(function setsUpWithTheCaughtError(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "L");
      assert.equal(document.querySelector("b")!.textContent, "L:settled");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
