import type { TestConfig } from "../../main.test";

// A `<let>` whose initial value reads another `<let>`, and a function and a
// getter reading the `<let>` itself.
export const config: TestConfig = {
  steps: [{ x: "a" }, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
