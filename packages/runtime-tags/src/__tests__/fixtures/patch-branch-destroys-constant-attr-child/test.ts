import type { TestConfig } from "../../main.test";

const click = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button")!.click();

// A child given a constant marks no attribute it renders, so its scope links to
// the branch that destroys it.
export const config: TestConfig = {
  patches: true,
  steps: [{}, click],
};
