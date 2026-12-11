import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// A server `<if>` in a caught `@catch` holds an `<await>` of client state: its body renders the
// label a later patch changed.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, show: true, label: "a", promise: Promise.resolve("a") },
    wait,
    click("button.open"),
    wait,
    navigate(() => ({
      fail: true,
      show: true,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      fail: true,
      show: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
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
