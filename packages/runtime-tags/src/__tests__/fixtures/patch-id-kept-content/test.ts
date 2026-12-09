import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  equivalent: false,
  steps: [
    { prefix: "old" },
    named(checkIds),
    { prefix: "next" },
    named(checkIds),
    click,
    click,
    named(checkIds),
    { prefix: "after" },
    named(checkIds),
  ],
};
function click(document: Document) {
  document.querySelector("button")!.click();
}
function checkIds(document: Document) {
  const input = document.querySelector("input")!;
  assert(input);
  assert.equal(input.labels?.length, 1);
  assert(input.title.endsWith(" " + input.id), input.title + " / " + input.id);
  assert.equal(input.labels![0].textContent, input.title);
}
