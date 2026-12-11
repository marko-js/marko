import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// One outer `@placeholder` over two bodies a patch creates for the page's own promise, in a caught
// `@catch` and in a server `<if>`: each body's patches wait for it, and the `@placeholder` goes once.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, show: false, label: "a", promise: Promise.resolve("a") },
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
    click("button.settle"),
    wait,
    named(function placeholderGone(document: Document) {
      assert.deepEqual(texts(document, "i"), []);
      assert.deepEqual(texts(document, "b"), ["L:settled"]);
      assert.deepEqual(texts(document, "s"), ["L:settled"]);
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
function texts(document: Document, sel: string) {
  return [...document.querySelectorAll(sel)].map((el) => el.textContent);
}
