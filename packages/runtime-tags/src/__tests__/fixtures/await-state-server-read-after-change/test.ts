import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of state whose body reads input, which changes after a click
// changes the state.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, clickOpen, wait, wait, { label: "b" }, wait, wait],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}
