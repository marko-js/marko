import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A sync throw creates the catch. A successful GET needs the document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug reports why the document is needed.
  skip_parity: true,
  steps: [
    { message: "ok" },
    click,
    { message: "x", boom: true },
    click,
    { message: "back" },
  ],
};
