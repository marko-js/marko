import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    {
      show: false,
      $global: { prefix: "Page ", serializedGlobals: ["prefix"] },
    },
    { show: true, $global: { prefix: "Page ", serializedGlobals: ["prefix"] } },
    (document: Document) => document.querySelector("button")!.click(),
  ],
};
