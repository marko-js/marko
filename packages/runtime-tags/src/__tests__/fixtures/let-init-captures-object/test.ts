import type { TestConfig } from "../../main.test";

// A `<let>` whose initial value is an object with a callback capturing the
// `<let>`.
export const config: TestConfig = {
  steps: [{}, click],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
