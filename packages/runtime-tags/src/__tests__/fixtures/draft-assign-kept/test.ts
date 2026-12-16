import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// Once assigned, a draft keeps the assignment through later values, as a `<let>` does.
export const config: TestConfig = {
  steps: [
    {},
    click("source"),
    click("assign"),
    click("source"),
    named(assertKeepsAssigned),
  ],
};

function click(text: string) {
  return (document: Document) =>
    document
      .querySelectorAll("button")
      .values()
      .find((button) => button.textContent === text)!
      .click();
}

function assertKeepsAssigned(document: Document) {
  assert.equal(document.querySelector("p")!.textContent, "9");
}
