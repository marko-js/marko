import type { TestConfig } from "../../main.test";

// `<const>` values holding a function that reads the `<const>` itself: one also
// reading a `<let>`, one reading nothing else, and a destructured part.
export const config: TestConfig = {
  steps: [{ x: "a" }, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
