import type { TestConfig } from "../../main.test";

// Nothing reads `reset`, so its assignment is dropped, and it assigns `value`
// through a name declared after the rest is read.
export const config: TestConfig = {
  steps: [
    {},
    (document: Document) =>
      document.querySelector<HTMLButtonElement>("button")!.click(),
  ],
};
