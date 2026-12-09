import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [{ label: "a" }, named(check), { label: "b" }, named(check)],
};

function check(document: Document) {
  const ids = new Set<string>();
  for (const input of document.querySelectorAll("input")) {
    assert(!ids.has(input.id), "duplicate " + input.id);
    ids.add(input.id);
    assert.equal(input.labels?.length, 1, "labels of " + input.id);
    assert.equal(
      input.title,
      input.labels![0].textContent + " " + input.id,
      "title of " + input.id,
    );
  }
}
