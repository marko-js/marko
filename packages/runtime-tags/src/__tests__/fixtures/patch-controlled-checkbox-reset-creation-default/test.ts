import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flushRAF, named } from "../../utils/resolve";

const showsPage = named(function assertShown(document: Document) {
  const input = document.querySelector("input")!;
  assert.equal(input.checked, true);
  assert.equal(input.defaultChecked, false);
});
function reset(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}

// A patch writes a controlled checkbox's value and leaves its default, as a client render
// does, so a later reset hands its handler the value the checkbox was created with.
export const config: TestConfig = {
  patches: true,
  steps: [{ on: false }, { on: true }, showsPage, reset, flushRAF],
};
