import type { TestConfig } from "../../main.test";

const remove = (document: Document) =>
  document.querySelector("button")!.click();

export const config: TestConfig = {
  steps: [{ show: true }, remove],
};
