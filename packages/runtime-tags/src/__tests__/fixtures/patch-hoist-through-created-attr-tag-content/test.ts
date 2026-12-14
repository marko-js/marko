import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A patch creates a form whose key handler clicks a button hoisted out of the attribute tag
// content its text area renders, which the patch builds from its shell.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, slug: "a" },
    { show: true, slug: "b" },
    enter,
    named(function assertSent(document: Document) {
      assert.equal(document.querySelector("output")!.textContent, "sent:b");
    }),
  ],
};

function enter(document: Document) {
  document.querySelector("textarea")!.dispatchEvent(
    new document.defaultView!.KeyboardEvent("keydown", {
      key: "Enter",
      bubbles: true,
      cancelable: true,
    }),
  );
}
