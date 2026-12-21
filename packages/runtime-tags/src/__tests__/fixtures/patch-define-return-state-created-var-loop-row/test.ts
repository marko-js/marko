import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Each created row's call takes the owner state its `<define>` returns into the
// row's own tag variable, which follows each client change.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: ["a"] },
    { items: ["a", "b"] },
    inc,
    { items: ["a", "b", "c"] },
    inc,
  ],
};
