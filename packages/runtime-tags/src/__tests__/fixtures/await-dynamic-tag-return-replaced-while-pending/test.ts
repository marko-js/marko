import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of a dynamic tag's `<return>`, which a click in the tag replaces
// while it is pending: the body renders and its effect runs once.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ show: true }, click, wait, wait],
};

function click(document: Document) {
  document.querySelector<HTMLElement>("button")!.click();
}
