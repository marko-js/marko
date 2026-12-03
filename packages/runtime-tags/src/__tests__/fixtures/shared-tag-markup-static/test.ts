import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, show],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}
