import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The `<await>` body the client creates holds `<let>`s of the value, two of
// them with change handlers.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("red") },
    wait,
    { show: true, label: "b", promise: Promise.resolve("SECRET_blue") },
    wait,
    clickSet,
    wait,
    clickSwap,
    wait,
  ],
};

function clickSet(document: Document) {
  document.querySelector<HTMLButtonElement>("button.set")!.click();
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
