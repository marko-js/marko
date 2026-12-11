import type { TestConfig } from "../../main.test";

function swap(document: Document) {
  document.getElementById("swap")!.click();
}

export const config: TestConfig = {
  steps: [{}, swap, swap],
};
