import type { TestConfig } from "../../main.test";

// A patch renders both uses of the returned content. The client keeps only
// the click handler and the variable that resumes the dynamic tag.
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
