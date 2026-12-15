import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A client error shows the `@catch`, which is the page's: the next patch
// rendering the body leaves it.
export const config: TestConfig = {
  patches: true,
  steps: [{ message: "a" }, click, { message: "b" }],
};
