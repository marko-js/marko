import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

declare global {
  var innerRuns: number | undefined;
}

// As `patch-await-state-caught-catch-derived-closure-later-patch`, the value derived in an outer
// body and read by an inner one, which settles after the later patch: its effect runs once.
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
    navigate(() => ({
      fail: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    click("button.settle2"),
    wait,
    named(function showsLatest(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "M?:settled");
      assert.equal(document.querySelector("u")!.textContent, "M?");
      assert.equal(document.querySelector("b")!.textContent, "M?:inner");
      assert.equal(document.defaultView!.innerRuns, 1);
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
