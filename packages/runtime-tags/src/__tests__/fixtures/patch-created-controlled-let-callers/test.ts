import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    (document: Document) =>
      document.querySelector<HTMLButtonElement>(".reset")!.click(),
    { show: true, quantity: 1 },
    (document: Document) =>
      document.querySelectorAll<HTMLButtonElement>(".set")[0].click(),
    (document: Document) =>
      document.querySelectorAll<HTMLButtonElement>(".set")[1].click(),
  ],
};
