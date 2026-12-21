import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function pick(document: Document) {
  document.querySelector<HTMLInputElement>("[value=m]")!.click();
}
const pickKept = named(function assertPickKept(document: Document) {
  assert.equal(
    document.querySelector<HTMLInputElement>(":checked")!.value,
    "m",
  );
  assert.equal(
    document.querySelector<HTMLInputElement>("[value=l]")!.defaultChecked,
    true,
  );
});

// A patch moving a radio group's default after the user picked `m` leaves `m` checked,
// as a client render does.
export const config: TestConfig = {
  patches: true,
  steps: [{ size: "s" }, pick, { size: "l" }, pickKept],
};
