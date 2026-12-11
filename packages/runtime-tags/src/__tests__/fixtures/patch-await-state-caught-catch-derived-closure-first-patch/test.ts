import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A caught `@catch` derives a value its body reads; with no later patch, the `@catch` the patch
// created holds it for the body as it renders.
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
    click("button.settle"),
    wait,
    named(function showsTheFirstPatchValue(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "L?");
      assert.equal(document.querySelector("b")!.textContent, "L?:settled");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
