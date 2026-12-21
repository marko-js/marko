import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A client error destroys the body. A GET needs the document to show it again.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug reports why the document is needed.
  skip_parity: true,
  steps: [{ message: "a" }, click, { message: "b" }],
};
