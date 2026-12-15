import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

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
    named(function check(document: Document) {
      assert.equal(document.querySelector<HTMLElement>("i.on")!.dataset.k, "M");
      assert.deepEqual(
        [...document.querySelectorAll("i")].map((el) => el.textContent),
        ["off", "on"],
      );
    }),
  ],
};
function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLElement>(selector)!.click();
  };
}
