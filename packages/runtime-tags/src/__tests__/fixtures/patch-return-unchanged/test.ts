import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  patches: true,
  steps: [{}, (doc: Document) => doc.querySelector("button")!.click()],
};
