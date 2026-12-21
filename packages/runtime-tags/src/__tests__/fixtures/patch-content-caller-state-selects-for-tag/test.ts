import type { TestConfig } from "../../main.test";

const row = (document: Document) => {
  document.querySelector<HTMLButtonElement>("li button")!.click();
};

// A child's `<for>` and dynamic tag over content, each selected by state the
// call passes: the client renders the content, so no shell ships.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, row, { title: "b" }, row, { title: "c" }],
};
