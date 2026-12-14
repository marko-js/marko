import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, (d: Document) => d.getElementById("a")!.click()],
};
