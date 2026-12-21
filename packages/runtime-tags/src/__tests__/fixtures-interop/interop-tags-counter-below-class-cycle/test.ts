import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelectorAll("button")[2]!.click();
}

export const config: TestConfig = {
  steps: [{}, click],
};
