import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    {
      show: false,
      $global: { prefix: "Count: ", serializedGlobals: ["prefix"] },
    },
    {
      show: true,
      $global: { prefix: "Count: ", serializedGlobals: ["prefix"] },
    },
    (document: Document) => document.querySelector("button")!.click(),
    {
      show: true,
      $global: { prefix: "Total: ", serializedGlobals: ["prefix"] },
    },
  ],
};
