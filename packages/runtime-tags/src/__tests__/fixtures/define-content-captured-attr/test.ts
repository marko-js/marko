import type { TestConfig } from "../../main.test";

const change = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button")!.click();

export const config: TestConfig = {
  steps: [{}, change, change],
};
