import type { TestConfig } from "../../main.test";

const increment = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
};

const reset = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.reset")!.click();
};

export const config: TestConfig = {
  steps: [{ show: true }, increment, increment, reset, increment],
};
