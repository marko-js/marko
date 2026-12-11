import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A try the client caught keeps the client's error: a later patch's settle changes nothing in its
// `@catch`, whose body the client rendered.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    click("button.break"),
    wait,
    navigate(() => ({
      fail: true,
      label: "M",
      promise: resolveAfter("SECRET_c"),
    })),
    wait,
    named(function keepsTheClientError(document: Document) {
      assert.equal(document.querySelector("i")!.textContent, "client");
      assert.equal(document.querySelector("b")!.textContent, "client:a");
    }),
  ],
};

function click(selector: string) {
  return function clickIt(document: Document) {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
