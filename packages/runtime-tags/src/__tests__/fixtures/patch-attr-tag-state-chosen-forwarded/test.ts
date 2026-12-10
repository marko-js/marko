import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector("button")!.click();
};

// The same, with the child passing the content on to the tag that renders it.
export const config: TestConfig = {
  patches: true,
  steps: [{ name: "a" }, toggle, { name: "b" }, toggle],
};
