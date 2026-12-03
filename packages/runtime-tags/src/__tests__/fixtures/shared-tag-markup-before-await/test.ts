import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// The branch around the toasts' first caller ends in a later flush.
export const config: TestConfig = {
  steps: [{}, flush, wait, toggle, clickB],
  equivalent: false,
};

function clickB(document: Document) {
  document.querySelector<HTMLButtonElement>(".b")!.click();
}

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
}
