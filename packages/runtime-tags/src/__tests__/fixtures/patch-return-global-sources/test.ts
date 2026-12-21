import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, $global: { name: "Ada", city: "Paris", visible: true } },
    (doc: Document) => doc.querySelector("button")!.click(),
    { on: true, $global: { name: "Bea", city: "Lima", visible: true } },
    { on: false, $global: { name: "Bea", city: "Lima", visible: false } },
  ],
};
