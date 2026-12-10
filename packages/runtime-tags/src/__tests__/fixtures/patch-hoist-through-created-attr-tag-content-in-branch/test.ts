import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A patch opens a row's edit form, whose key handler clicks a button hoisted out of the
// attribute tag content its text area renders, which the patch builds from its shell.
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      messages: [
        { id: "a", text: "one" },
        { id: "b", text: "two" },
      ],
    },
    {
      messages: [
        { id: "a", text: "one" },
        { id: "b", text: "two" },
      ],
      editId: "b",
    },
    enter,
    named(function assertSaved(document: Document) {
      assert.equal(
        document.querySelector("output[data-id=b]")!.textContent,
        "save:b",
      );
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
