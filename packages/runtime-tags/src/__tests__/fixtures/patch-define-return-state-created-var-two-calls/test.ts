import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Two calls in one created scope share its setup, each wired by its own accessor, inside
// a created scope wiring a third: every tag variable follows the owner state.
export const config: TestConfig = {
  patches: true,
  steps: [
    { a: false, b: false },
    { a: true, b: false },
    inc,
    { a: true, b: true },
    inc,
    { a: false, b: true },
    { a: true, b: true },
    inc,
  ],
};
