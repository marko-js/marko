import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of state, counted by its `<try>`'s `@placeholder`, whose promise
// a click replaces while it is pending: the body renders and its effect runs once.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, wait, wait],
};

function click(document: Document) {
  document.querySelector<HTMLElement>("button")!.click();
}
