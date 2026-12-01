import type { TestConfig } from "../../main.test";

// A key a rest leaves out is `undefined` wherever it is read from the rest.
export const config: TestConfig = {
  steps: [
    {},
    (document: Document) =>
      document.querySelector<HTMLButtonElement>(".update")!.click(),
    (document: Document) =>
      document.querySelector<HTMLButtonElement>(".toggle")!.click(),
    (document: Document) =>
      document.querySelector<HTMLButtonElement>(".toggle")!.click(),
  ],
};
