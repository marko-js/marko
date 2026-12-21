import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A created call's tag variable takes the owner state its `<define>` returns:
// the call's scope renders it and follows each client change.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    inc,
    { show: true },
    { show: false },
    { show: true },
    inc,
  ],
};
