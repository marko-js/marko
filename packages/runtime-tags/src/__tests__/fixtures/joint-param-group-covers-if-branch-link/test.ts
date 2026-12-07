import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
}

export const config: TestConfig = {
  steps: [{}, click, click, click],
};
