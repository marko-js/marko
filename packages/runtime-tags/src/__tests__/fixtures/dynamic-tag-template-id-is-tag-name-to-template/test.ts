import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// Card's optimized id is `b`, the name of the native tag it swaps with.
export const config: TestConfig = {
  steps: [{}, click, click],
};
