import type { TestConfig } from "../../main.test";

// A patch renders returned content directly, in a conditional and through a child.
// The client keeps the click handler and tag variable.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    (document: Document) =>
      document.querySelector<HTMLButtonElement>("p button")!.click(),
    { show: true, label: "c" },
    (document: Document) =>
      document.querySelector<HTMLButtonElement>("p button")!.click(),
    { show: false, label: "d" },
    { show: true, label: "e" },
  ],
};
