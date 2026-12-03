import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The `<await>` body the client creates holds a `<let>` that reads another of
// the value and captures itself.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    { show: true, label: "b", promise: Promise.resolve("SECRET_blue") },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
