import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Input shows the body with a promise that never settles, which the `<let>`
// ignores; an `<if>` on the value holds a `<let>`, a `<style>` and input.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    { show: true, label: "b", promise: new Promise(never) },
    wait,
    clickSwap,
    wait,
  ],
};

function never() {}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
