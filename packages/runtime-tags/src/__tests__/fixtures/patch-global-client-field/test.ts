import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, $global: { user: "bob", serializedGlobals: ["user"] } },
    { show: false, $global: { user: "ann", serializedGlobals: ["user"] } },
    (document: Document) => document.querySelector("button")!.click(),
    (document: Document) => document.querySelector("button")!.click(),
  ],
};
