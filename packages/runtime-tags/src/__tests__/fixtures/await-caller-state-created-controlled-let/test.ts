import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The `<await>` body the client creates holds a `<let>` with a change handler,
// reading a `<let>` of the value and a param the caller passes from its state.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("p") },
    wait,
    clickSet,
    { show: true, label: "SECRET_b", promise: Promise.resolve("p") },
    wait,
  ],
};

function clickSet(document: Document) {
  document.querySelector<HTMLButtonElement>("button.set")!.click();
}
