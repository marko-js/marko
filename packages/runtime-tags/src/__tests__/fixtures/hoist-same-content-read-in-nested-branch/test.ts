import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// A branch inside the row reads the row's hoisted element and `<const>` through
// its owner chain, which needs none of the loop's branch scopes.
export const config: TestConfig = {
  steps: [{ items: ["a", "b"], show: true }, click],
};
