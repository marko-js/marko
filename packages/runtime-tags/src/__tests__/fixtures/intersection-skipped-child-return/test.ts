import type { TestConfig } from "../../main.test";
const increment = (doc: Document) => doc.querySelector("button")!.click();
export const config: TestConfig = {
  steps: [
    {},
    increment,
    (doc: Document) => doc.querySelectorAll("button")[1]!.click(),
    increment,
  ],
};
