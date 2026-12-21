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
}
const keepsEdits = named(function assertEdits(document: Document) {
  const box = document.querySelector<HTMLInputElement>("[type=checkbox]")!;
  assert.equal(box.checked, true);
  assert.equal(box.defaultChecked, false);
  const select = document.querySelector("select")!;
  assert.equal(select.value, "old");
  assert.equal(
    select.querySelector<HTMLOptionElement>("[value=new]")!.defaultSelected,
    true,
  );
  assert.equal(
    document.querySelector<HTMLInputElement>("[type=radio]:checked")!.value,
    "m",
  );
  assert.equal(
    document.querySelector<HTMLInputElement>("[value=s]")!.defaultChecked,
    true,
  );
  assert.equal(document.querySelector("p")!.textContent, "true old m");
});

// A bound checkbox, select and radio group the page seeds keep the user's changes,
// and their state, through a submission whose page renders other values.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, sort: "new", size: "s" },
    edit,
    { on: true, sort: "top", size: "l" },
    keepsEdits,
  ],
};
