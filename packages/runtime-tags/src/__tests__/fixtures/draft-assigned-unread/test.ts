import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// A draft nothing reads keeps no value, so assigning it is only its value.
export const config: TestConfig = {
  steps: [{}, click],
};
