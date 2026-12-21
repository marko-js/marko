import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The same in the rows of a loop no patch changes, which a patch pairs.
// Each row's `<await>` keeps its settled body.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, click, { label: "b" }, flush],
};
