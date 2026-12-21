import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function edit(document: Document) {
  const view = document.defaultView!;
  document.querySelector<HTMLInputElement>("[type=checkbox]")!.click();
  const select = document.querySelector("select")!;
  select.value = "old";
  select.dispatchEvent(new view.Event("input", { bubbles: true }));
  document.querySelector<HTMLInputElement>("[value=m]")!.click();
  for (const el of document.querySelectorAll<HTMLInputElement>(
    "[name=plain], [name=heard]",
  )) {
    el.value = "typed";
    el.dispatchEvent(new view.Event("input", { bubbles: true }));
  }
}
const keepsEdits = named(function assertEdits(document: Document) {
  const box = document.querySelector<HTMLInputElement>("[type=checkbox]")!;
  assert.equal(box.checked, true);
  assert.equal(box.defaultChecked, false);
  assert.equal(document.querySelector("select")!.value, "old");
  assert.equal(
    document.querySelector<HTMLInputElement>("[type=radio]:checked")!.value,
    "m",
  );
  const plain = document.querySelector<HTMLInputElement>("[name=plain]")!;
  assert.equal(plain.value, "typed");
  assert.equal(plain.defaultValue, "p2");
  assert.equal(
    document.querySelector<HTMLInputElement>("[name=heard]")!.value,
    "p2",
  );
  assert.equal(document.querySelector("p")!.textContent, "true old m typed");
});

// Wrappers spreading onto each control kind keep the state they are bound to through a
// submission; an unbound one keeps what was typed, and one the page controls shows its
// new value without calling its handler.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, sort: "new", size: "s", plain: "p1" },
    edit,
    { on: true, sort: "top", size: "l", plain: "p2" },
    keepsEdits,
  ],
};
