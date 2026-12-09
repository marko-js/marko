import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  equivalent: false,
  steps: [
    {
      heading: "provided-heading",
      items: [{ key: "a", uid: "provided-a" }, { key: "b" }],
    },
    named(checkIds),
    {
      heading: undefined,
      items: [{ key: "b" }, { key: "c", uid: "provided-c" }],
    },
    named(checkIds),
    click,
    named(checkIds),
    {
      heading: false,
      items: [
        { key: "b", uid: "provided-b" },
        { key: "c", uid: 0 },
      ],
    },
    named(checkIds),
    click,
    named(checkIds),
    {
      heading: "provided-heading",
      items: [{ key: "c" }, { key: "d", uid: false }],
    },
    named(checkIds),
  ],
};

function checkIds(document: Document) {
  const seen = new Set<string>();
  for (const element of document.querySelectorAll("[id]")) {
    assert(!seen.has(element.id), "duplicate id: " + element.id);
    seen.add(element.id);
  }
  for (const input of document.querySelectorAll<HTMLInputElement>(
    "input[id]",
  )) {
    assert.equal(input.labels?.length, 1, input.outerHTML);
    const ref = input.getAttribute("aria-describedby");
    if (ref) assert(document.getElementById(ref), "missing reference: " + ref);
  }
}

function click(document: Document) {
  document.querySelector("button")!.click();
}
