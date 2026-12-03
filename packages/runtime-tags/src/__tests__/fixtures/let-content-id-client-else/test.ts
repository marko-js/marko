import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")?.click();

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    named(check),
    { show: true, label: "b" },
    named(check),
    click,
    { show: false, label: "c" },
    { show: true, label: "d" },
    named(check),
  ],
};

function check(document: Document) {
  const ids = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!ids.has(input.id), "duplicate " + input.id);
    ids.add(input.id);
    assert.equal(input.labels?.length, 1, "labels of " + input.id);
  }
}
