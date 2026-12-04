import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of a child's `<return>`, whose rejecting promise a click in the
// child replaces while it is pending: the latest value renders, not `@catch`.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, wait, wait],
};

// The server renders the rejection, so its page has no button.
function click(document: Document) {
  document.querySelector<HTMLElement>("button")?.click();
}
