import type { TestConfig } from "../../main.test";

function fail(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  steps: [{}, fail, fail],
};
