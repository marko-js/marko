import type { TestConfig } from "../../main.test";

// A dynamic tag's body content picks between two templates by input, on a page
// with no client code.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { tag: "div", bold: true, label: "a" },
    { tag: "div", bold: false, label: "b" },
  ],
};
