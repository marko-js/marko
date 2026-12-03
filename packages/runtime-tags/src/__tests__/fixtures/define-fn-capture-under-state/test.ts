import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { a: "A", x: true },
    { a: "B", x: true },
    toggle,
    { a: "C", x: true },
    toggle,
  ],
};
