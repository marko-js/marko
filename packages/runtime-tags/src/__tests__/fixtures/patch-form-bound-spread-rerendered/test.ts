import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function edit(document: Document) {
  const view = document.defaultView!;
  document.querySelector<HTMLInputElement>("[type=checkbox]")!.click();
  const title = document.querySelector<HTMLInputElement>("[name=title]")!;
  title.value = "typed";
  title.dispatchEvent(new view.Event("input", { bubbles: true }));
}
const keepsEdits = named(function assertEdits(document: Document) {
  const box = document.querySelector<HTMLInputElement>("[type=checkbox]")!;
  assert.equal(box.checked, true);
  assert.equal(box.defaultChecked, false);
  assert.equal(box.title, "");
  const title = document.querySelector<HTMLInputElement>("[name=title]")!;
  assert.equal(title.value, "typed");
  assert.equal(title.defaultValue, "t1");
  assert.equal(title.placeholder, "");
  assert.equal(document.querySelector("p")!.textContent, "true typed");
});

// Wrappers spreading a bound checkbox and text field beside an error the submission's
// page clears: the patch applies each spread again, and each field shows its state.
export const config: TestConfig = {
  patches: true,
  steps: [
    { post: { on: false, title: "t1" }, error: "Required" },
    edit,
    { post: { on: true, title: "t2" } },
    keepsEdits,
  ],
};
