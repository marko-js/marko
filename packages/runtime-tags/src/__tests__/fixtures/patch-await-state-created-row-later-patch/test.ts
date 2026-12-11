import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

// Server rows a patch creates, holding a client-settled body: a later patch re-sends it.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { items: [], promise: Promise.resolve("a") },
    wait,
    click("button.open"),
    wait,
    navigate(() => ({
      items: [{ id: 1, label: "L" }],
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      items: [{ id: 1, label: "M" }],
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
