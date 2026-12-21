import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    (doc: Document) => doc.querySelector("button")!.click(),
    (doc: Document) => doc.querySelector<HTMLButtonElement>(".set")!.click(),
    (doc: Document) => doc.querySelector<HTMLButtonElement>(".set")!.click(),
  ],
};
