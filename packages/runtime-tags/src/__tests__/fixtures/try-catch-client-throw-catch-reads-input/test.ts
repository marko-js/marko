import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A click makes a `<try>` body throw on the client: its `@catch` content reads
// the error and input.
export const config: TestConfig = {
  steps: [{ message: "a" }, click],
};
