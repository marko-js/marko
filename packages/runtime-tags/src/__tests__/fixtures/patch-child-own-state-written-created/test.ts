import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A newly visible child reads the caller's edited count on its first render.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, $global: { flag: "!", serializedGlobals: ["flag"] } },
    click,
    { show: true, $global: { flag: "!", serializedGlobals: ["flag"] } },
    click,
  ],
};
