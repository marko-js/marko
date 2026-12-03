import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Input shows a child after a click changes the state its caller passes it; the
// child also reads `$global`.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, $global: { flag: "!", serializedGlobals: ["flag"] } },
    click,
    { show: true, $global: { flag: "!", serializedGlobals: ["flag"] } },
    click,
  ],
};
