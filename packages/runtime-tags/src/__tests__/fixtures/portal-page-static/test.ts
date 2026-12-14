import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  skip_csr: true,
  steps: [
    {},
    (document: Document) => document.querySelector("button")!.click(),
  ],
};
