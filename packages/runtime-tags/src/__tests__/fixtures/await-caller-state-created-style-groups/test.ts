import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The client renders ten ids, then creates the `<await>` body, whose `<style>`
// reads the value and a param.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickPrefix,
    wait,
    { show: true, label: "b}", promise: Promise.resolve("SECRET_blue") },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function clickPrefix(document: Document) {
  document.querySelector<HTMLButtonElement>("button.prefix")!.click();
}
