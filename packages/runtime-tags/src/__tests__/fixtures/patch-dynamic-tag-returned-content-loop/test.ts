import type { TestConfig } from "../../main.test";

// The client decides when to open the header. The rows mount independently.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a", first: false },
    { show: true, label: "b", first: false },
    (document: Document) => document.querySelector("button")!.click(),
    { show: true, label: "c", first: true },
    { show: true, label: "d", first: true },
    (document: Document) => document.querySelector("button")!.click(),
  ],
};
