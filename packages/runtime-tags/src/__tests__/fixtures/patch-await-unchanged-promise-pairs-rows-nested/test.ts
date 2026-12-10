import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Rows a patch pairs, each with an `<await>` holding another, neither of whose
// promises a patch changes: each row's copies render and write nothing.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, click, { label: "b" }, flush],
};
