import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { $global: { name: "Ada", serializedGlobals: { name: true } } },
    { $global: { name: "Bea", serializedGlobals: { name: true } } },
    { $global: { name: "", serializedGlobals: { name: true } } },
    (doc: Document) => doc.querySelector("button")!.click(),
    (doc: Document) => doc.querySelector("button")!.click(),
  ],
};
