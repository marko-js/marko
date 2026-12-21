import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A body the flush creates from the server's promise takes the fill of a `<let>` whose
// initial value holds a function reading it.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    { show: true, label: "b", promise: Promise.resolve("blue") },
    wait,
    clickLog,
  ],
};

function clickLog(document: Document) {
  document.querySelector<HTMLButtonElement>("button.log")!.click();
}
