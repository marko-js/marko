import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector("button")!.click();
};

// An attribute tag client state picks, rendered by the child's dynamic tag: a
// patch keeps the unrendered content's reads current for the next toggle.
export const config: TestConfig = {
  patches: true,
  steps: [{ name: "a" }, toggle, { name: "b" }, toggle],
};
