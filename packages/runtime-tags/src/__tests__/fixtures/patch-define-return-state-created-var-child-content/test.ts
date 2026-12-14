import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Content a created child renders calls a `<define>` returning owner state: the
// content's tag variable takes it and follows each client change.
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
