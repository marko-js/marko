import type { TestConfig } from "../../main.test";

const add = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The call passes state to a group beside the param selecting the content's
// structure, which the server picks: a patch creates the content.
export const config: TestConfig = {
  patches: true,
  steps: [{}, { error: "a" }, add, { error: undefined }, { error: "b" }, add],
};
