import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` whose rejecting promise a click replaces while it is pending:
// the latest value renders, not `@catch`, and the body's effect runs once.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, wait, wait],
};

function click(document: Document) {
  document.querySelector<HTMLElement>("button")!.click();
}
