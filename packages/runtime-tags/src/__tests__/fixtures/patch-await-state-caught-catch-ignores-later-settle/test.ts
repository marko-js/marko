import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A caught try keeps the error it caught: a later patch's slow server copy changes nothing in
// its `@catch`, whose body the patch that created it rendered.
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
      promise: resolveAfter("SECRET_c"),
    })),
    wait,
    named(function keepsTheCaughtError(document: Document) {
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
