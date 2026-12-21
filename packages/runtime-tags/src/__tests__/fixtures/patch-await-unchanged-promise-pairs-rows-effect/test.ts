import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Rows a patch pairs, each with an `<await>` no patch changes whose effect
// reads what the patch changes: each row's copy renders and re-runs it.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, click, { label: "b" }, flush],
};
