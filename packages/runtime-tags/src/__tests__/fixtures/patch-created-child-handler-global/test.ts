import type { TestConfig } from "../../main.test";

const check = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".detail")!.click();
};

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, $global: { user: "Ann", serializedGlobals: ["user"] } },
    { show: true, $global: { user: "Ann", serializedGlobals: ["user"] } },
    check,
    (document: Document) => document.querySelector("button")!.click(),
    check,
  ],
};
