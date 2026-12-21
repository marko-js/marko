import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function type(document: Document) {
  const view = document.defaultView!;
  for (const el of document.querySelectorAll<HTMLInputElement>(
    "input, textarea",
  )) {
    el.value = "typed " + el.name;
    el.dispatchEvent(new view.Event("input", { bubbles: true }));
  }
}
const keepsEcho = named(function assertEcho(document: Document) {
  const title = document.querySelector("input")!;
  assert.equal(title.value, "typed title");
  assert.equal(title.defaultValue, "typed title");
  assert.equal(document.querySelector("textarea")!.value, "typed body");
  assert.equal(document.querySelector("span")!.textContent, "typed body");
  assert.equal(document.querySelector("p")!.textContent, "Too short");
});

// A refused submission rendered in place echoes the values into an unbound field and
// bound state, and its error from input: the form keeps what was typed and shows the error.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    type,
    {
      values: { title: "typed title", body: "typed body" },
      error: "Too short",
    },
    keepsEcho,
  ],
};
