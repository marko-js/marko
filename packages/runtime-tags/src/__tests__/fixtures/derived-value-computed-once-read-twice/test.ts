import assert from "node:assert";

import type { TestConfig } from "../../main.test";

const click = (document: Document) => document.querySelector("button")!.click();
const shows = (expected: string) => (document: Document) =>
  assert.equal(document.querySelector("p")!.textContent, expected);

export const config: TestConfig = {
  steps: [{}, shows("a: 1 id"), click, shows("b: 1 id")],
};
