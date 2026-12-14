import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function pick(document: Document) {
  document.querySelector<HTMLInputElement>("[value=m]")!.click();
}
const noneChecked = named(function assertNoneChecked(document: Document) {
  assert.equal(document.querySelector(":checked"), null);
  assert.equal(
    document.querySelector<HTMLInputElement>("[value=l]")!.defaultChecked,
    true,
  );
});

// A patch moving a radio group's default after the user picked `m` leaves none checked,
// as main's client render does; a main fix for radio groups is queued separately.
export const config: TestConfig = {
  patches: true,
  steps: [{ size: "s" }, pick, { size: "l" }, noneChecked],
};
