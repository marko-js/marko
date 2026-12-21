import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  patches: true,
  steps: [
    { $global: { flag: "a" } },
    { $global: { flag: "b" } },
    (doc: Document) => doc.querySelector("button")!.click(),
  ],
};
