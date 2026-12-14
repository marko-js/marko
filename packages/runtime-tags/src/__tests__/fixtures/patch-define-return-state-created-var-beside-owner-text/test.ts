import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The owner renders its state at the accessor a created call's tag variable
// renders at: the variable's text lands in the call's scope, never the owner's.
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
