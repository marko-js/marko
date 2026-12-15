import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A sync throw creates the catch. A successful navigation restores the body.
export const config: TestConfig = {
  patches: true,
  steps: [
    { message: "ok" },
    click,
    { message: "x", boom: true },
    click,
    { message: "back" },
  ],
};
