import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The `<await>` body the client creates holds assigned `<let>`s initialized
// from `<let>`s of the value and a param.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    { show: true, label: "b", promise: Promise.resolve("SECRET_blue") },
    wait,
    clickSwap,
    wait,
    clickE,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function clickE(document: Document) {
  document.querySelector<HTMLButtonElement>("button.e")!.click();
}
