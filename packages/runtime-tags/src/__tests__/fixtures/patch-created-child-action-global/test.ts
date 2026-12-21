import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    {
      show: false,
      label: "Add",
      $global: { suffix: "!", serializedGlobals: ["suffix"] },
    },
    {
      show: true,
      label: "Add",
      $global: { suffix: "!", serializedGlobals: ["suffix"] },
    },
    (document: Document) => document.querySelector("button")!.click(),
    {
      show: true,
      label: "More",
      $global: { suffix: "?", serializedGlobals: ["suffix"] },
    },
  ],
};
