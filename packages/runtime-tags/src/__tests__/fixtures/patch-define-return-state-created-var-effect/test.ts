import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A script alone reads a created call's tag variable: it runs once per created call
// with the owner state the `<define>` returns, and again as that state changes.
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
