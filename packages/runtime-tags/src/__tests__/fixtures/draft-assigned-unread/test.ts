import type { TestConfig } from "../../main.test";

// A draft nothing reads keeps no value, so assigning it is only its value.
export const config: TestConfig = {
  steps: [{}, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
