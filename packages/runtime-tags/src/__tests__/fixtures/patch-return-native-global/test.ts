import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, show: true, $global: { g: "g0" } },
    { on: true, show: true, $global: { g: "g1" } },
    (doc: Document) => doc.querySelector<HTMLButtonElement>(".check")!.click(),
  ],
};
