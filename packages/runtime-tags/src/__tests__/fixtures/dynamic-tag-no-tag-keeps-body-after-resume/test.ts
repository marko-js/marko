import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// The server writes a body with no tag no key either; an update keeps its branch.
export const config: TestConfig = {
  steps: [{}, click, click],
};
