import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The same for a child's `<await>` its caller passes a promise no patch
// changes: the call's group is constant, so the body pairs.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, click, { label: "b" }, flush],
};
