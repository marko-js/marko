import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  equivalent: false,
  steps: [
    { items: [{ key: "a" }, { key: "b" }] },
    { items: [{ key: "b" }, { key: "c" }] },
    named(checkReferences),
  ],
};

function checkReferences(document: Document) {
  for (const input of document.querySelectorAll("input")) {
    const id = input.getAttribute("aria-describedby")!;
    assert.equal(document.getElementById(id)?.textContent, "Fields");
  }
}
