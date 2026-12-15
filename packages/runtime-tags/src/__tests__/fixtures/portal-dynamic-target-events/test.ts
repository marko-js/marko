import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function click(id: string) {
  return (document: Document) => document.getElementById(id)!.click();
}

export const config: TestConfig = {
  steps: [
    {},
    click("a"),
    click("b"),
    click("swap"),
    click("a"),
    click("b"),
    click("toggle"),
    click("b"),
    click("swap"),
    (document: Document) => document.head.click(),
    (document: Document) =>
      assert.equal(document.querySelector("output")!.textContent, "2"),
    click("toggle"),
    (document: Document) => document.head.click(),
    (document: Document) =>
      assert.equal(document.querySelector("output")!.textContent, "3"),
  ],
};
