import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<define>` body a created branch composes calls another returning owner state:
// the composed scope's tag variable takes it and follows each client change.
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
