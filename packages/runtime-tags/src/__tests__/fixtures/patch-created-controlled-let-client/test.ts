import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    (document: Document) => document.querySelectorAll("button")[0].click(),
    (document: Document) => document.querySelectorAll("button")[1].click(),
  ],
};
