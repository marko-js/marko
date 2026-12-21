import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const save = { label: "Save" };
export const update = { label: "Update" };
export const showsUpdate = named(function assertLabel(document: Document) {
  assert.equal(
    document.querySelector("input")!.getAttribute("value"),
    "Update",
  );
});

// A submit button whose change handler is nullish writes its `value` attribute, as a client
// render does, so its label follows each page.
export const config: TestConfig = {
  patches: true,
  steps: [save, update, showsUpdate],
};
