import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function click(text: string) {
  return (document: Document) =>
    document
      .querySelectorAll("button")
      .values()
      .find((button) => button.textContent === text)!
      .click();
}

const keepsAssigned = named(function assertKeepsAssigned(document: Document) {
  assert.equal(document.querySelector("p")!.textContent, "9");
});

// Once assigned, a draft keeps the assignment through later values, as a `<let>` does.
export const config: TestConfig = {
  steps: [{}, click("source"), click("assign"), click("source"), keepsAssigned],
};
