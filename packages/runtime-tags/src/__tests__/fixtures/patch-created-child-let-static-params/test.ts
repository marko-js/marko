import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, click],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
