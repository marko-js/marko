import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// An `<await>` whose promise no patch changes keeps its settled body: a patch
// pairs it, as a client render keeps it, so its DOM state survives.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, click, { label: "b" }, flush],
};
