import type { TestConfig } from "../../main.test";

// The server reads a key of a rest it does not build from the value, as the
// browser does; a tag variable naming part of the rest keeps it built.
export const config: TestConfig = {
  steps: [
    {},
    (document: Document) =>
      document.querySelector<HTMLButtonElement>("button")!.click(),
  ],
};
