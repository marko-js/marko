import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The `<await>` body the client creates holds `<let>`s initialized through
// other `<let>`s of the value, in the body and in a child.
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
