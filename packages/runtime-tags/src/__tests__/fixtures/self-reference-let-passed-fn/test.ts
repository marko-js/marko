import type { TestConfig } from "../../main.test";

// A `<let>` whose own function is its only reader after resume: a child calls it.
export const config: TestConfig = {
  steps: [{ x: "a" }, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
