import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("toggle")!.click();
}

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, toggle, toggle],
};
