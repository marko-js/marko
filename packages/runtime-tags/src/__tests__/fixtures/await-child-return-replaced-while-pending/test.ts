import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of a child's `<return>`, which a click in the child replaces
// while it is pending: the body renders and its effect runs once.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, wait, wait],
};

function click(document: Document) {
  document.querySelector<HTMLElement>("button")!.click();
}
