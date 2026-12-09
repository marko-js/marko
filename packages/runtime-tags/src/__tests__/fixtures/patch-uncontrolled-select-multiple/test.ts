import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function add(document: Document) {
  const select = document.querySelector<HTMLSelectElement>(".chosen")!;
  select.options[2].selected = true;
  select.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
const keepsShown = named(function assertShown(document: Document) {
  const picks = (name: string, selected: "selected" | "defaultSelected") =>
    Array.from(
      document.querySelector<HTMLSelectElement>(`.${name}`)!.options,
      (option) => (option[selected] ? option.value : ""),
    ).join("");
  assert.equal(picks("left", "selected"), "a");
  assert.equal(picks("chosen", "selected"), "ac");
  assert.equal(picks("left", "defaultSelected"), "ab");
  assert.equal(picks("chosen", "defaultSelected"), "ab");
});

// A patch moves two multiple selects' defaults, and each keeps what it shows: the
// first page's pick while left alone, then the user's added one on the one changed.
export const config: TestConfig = {
  patches: true,
  // A fresh load of the new page shows its default.
  compare_defaults: true,
  steps: [
    { picks: ["a"] },
    { picks: ["b"] },
    add,
    { picks: ["a", "b"] },
    keepsShown,
  ],
};
