import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// An `<await>` no patch changes, in a branch a patch creates: the created body
// still renders.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, click, { show: true }, flush, wait, flush],
};
