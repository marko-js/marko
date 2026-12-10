import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A wrapper forwards content to a child inside a branch the call's state selects: the
// client renders the child, and so the content, so no shell ships.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, toggle, { title: "b" }, toggle, { title: "c" }],
};
