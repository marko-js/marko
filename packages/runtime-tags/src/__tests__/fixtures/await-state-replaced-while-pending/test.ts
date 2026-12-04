import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of state whose promise a click replaces while it is pending:
// the body renders and its effect runs once, with the latest value.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, wait, wait],
};

function click(document: Document) {
  document.querySelector<HTMLElement>("button")!.click();
}
