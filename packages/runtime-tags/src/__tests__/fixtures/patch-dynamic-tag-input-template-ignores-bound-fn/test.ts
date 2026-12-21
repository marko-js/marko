import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertShown(document: Document) {
    assert.equal(document.querySelector("p")!.textContent, text);
  });

// A dynamic tag that can only render an imported template passes it a function with filled
// references, which the template never reads: nothing holds it, so the page links no record.
export const config: TestConfig = {
  patches: true,
  steps: [{ on: true, title: "a" }, { on: true, title: "b" }, shows("child")],
};
