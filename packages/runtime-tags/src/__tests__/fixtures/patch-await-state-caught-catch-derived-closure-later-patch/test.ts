import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A caught `@catch` derives a value its body reads; a later patch changes its source and the
// client re-derives it before the body renders.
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
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    click("button.settle"),
    wait,
    named(function showsLatest(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "M?");
      assert.equal(document.querySelector("b")!.textContent, "M?:settled");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
