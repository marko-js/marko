import assert from "node:assert";

import type { TestConfig } from "../../main.test";

const click = (document: Document) => document.querySelector("button")!.click();
const shows = (expected: string) => (document: Document) =>
  assert.equal(document.querySelector("button")!.textContent, expected);

export const config: TestConfig = {
  steps: [{}, shows("0"), click, shows("1")],
};
