import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of state whose body reads input, which changes before a click
// replaces the pending promise.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, { label: "b" }, clickOpen, wait, wait],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}
